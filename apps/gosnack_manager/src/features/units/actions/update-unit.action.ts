"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { createClient } from "@/core/supabase/server";
import { createUnitSchema, updateUnit } from "@/domains/units";
import { revalidatePath } from "next/cache";
import z from "zod";

/* Values ------------------------------------------------------------------- */
/**
 * Valores do formulário de edição de unidade escolar.
 */
export type UpdateUnitValues = {
  name: string;
  address: string;
};

/* States ------------------------------------------------------------------- */
/**
 * Estado da edição de unidade.
 */
export type UpdateUnitState =
  | { status: "idle" } // Inicial
  | { status: "invalid"; values: UpdateUnitValues; fieldErrors: Partial<Record<keyof UpdateUnitValues, string>> } // Inválido
  | { status: "success"; name: string } // Sucesso
  | { status: "error"; values: UpdateUnitValues; formError: "updateFailed" | "notFound" }; // Erro

/* Action ------------------------------------------------------------------- */
/**
 * Server Action para editar o nome e endereço de uma unidade escolar.
 *
 * @param unitId ID da unidade escolar a ser editada.
 * @param _prev Estado anterior da edição.
 * @param formData Dados do formulário de edição.
 */
export async function updateUnitAction(unitId: string, _prev: UpdateUnitState, formData: FormData): Promise<UpdateUnitState> {
  // Valores do form
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim(),
  };

  // Validar formulário
  const parsed = createUnitSchema.safeParse(values);
  if (!parsed.success) {
    const flat = z.flattenError(parsed.error).fieldErrors;
    return { status: "invalid", values, fieldErrors: { name: flat.name?.[0], address: flat.address?.[0] } };
  }

  // Chamar API do Supabase
  const supabase = await createClient();
  const result = await updateUnit(supabase, unitId, parsed.data);

  // Verificar se houve erro
  if (!result.success) {
    if (result.code === "duplicate") {
      return {
        status: "invalid",
        values,
        fieldErrors: {
          [result.field]: `${result.field}Duplicate`,
        },
      };
    }
    return { status: "error", values, formError: result.code === "notFound" ? "notFound" : "updateFailed" };
  }

  // Atualizar lista e página de detalhes
  revalidatePath(ROUTES.units.list);
  revalidatePath(ROUTES.units.details(unitId));
  // Retornar sucesso
  return { status: "success", name: parsed.data.name };
}
