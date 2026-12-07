"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { createClient } from "@/core/supabase/server";
import { createUnitSchema, UnitFormField, UnitFormValues, updateUnit } from "@/domains/units";
import { revalidatePath } from "next/cache";
import z from "zod";

/* States ------------------------------------------------------------------- */
/**
 * Estado da edição de unidade.
 */
export type UpdateUnitState = FormState<
  UnitFormValues, // valores do form
  UnitFormField, // campos do form
  "updateFailed" | "notFound", // códigos de erro
  { name: string } // valores de sucesso
>;

/* Action ------------------------------------------------------------------- */
/**
 * Server Action para editar os campos textuais de uma unidade escolar.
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
    return { status: "invalid", fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  // Chamar API do Supabase
  const supabase = await createClient();
  const result = await updateUnit(supabase, unitId, parsed.data);

  // Verificar se houve erro
  if (!result.success) {
    if (result.code === "duplicate") {
      // Erro duplicado
      return {
        status: "invalid",
        values,
        fieldErrors: {
          [result.field]: [`${result.field}Duplicate`],
        },
      };
    }
    // Erro genérico
    return {
      status: "error",
      values,
      code:
        result.code === "notFound"
          ? "notFound" // unidade não encontrada
          : "updateFailed", // erro genérico
    };
  }

  // Revalidar cache das páginas de unidade
  revalidatePath(ROUTES.units.list);
  revalidatePath(ROUTES.units.details(unitId));
  // Retornar sucesso
  return { status: "success", name: parsed.data.name };
}
