"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { createClient } from "@/core/supabase/server";
import { createUnit, createUnitSchema, type UnitFormField, type UnitFormValues } from "@/domains/units";
import { revalidatePath } from "next/cache";
import z from "zod";

/* States ------------------------------------------------------------------- */
/**
 * Estado do cadastro de unidades.
 */
export type CreateUnitState = FormState<
  UnitFormValues, // valores do form
  UnitFormField, // campos do form
  "createFailed", // códigos de erro
  { unitId: string; name: string } // valores de sucesso
>;

/* Action ------------------------------------------------------------------- */
/**
 * Server action para criar uma unidade.
 *
 * @param _prev Estado anterior do cadastro de unidades.
 * @param formData Dados do formulário de cadastro de unidades.
 *
 * @returns Novo estado do cadastro de unidades.
 */
export async function createUnitAction(_prev: CreateUnitState, formData: FormData): Promise<CreateUnitState> {
  // Extrair dados do formulário
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    address: String(formData.get("address") ?? "").trim(),
  };

  // Validar formulário
  const parsed = createUnitSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "invalid",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  // Executar cadastro no Supabase
  const supabase = await createClient();
  const result = await createUnit(supabase, parsed.data);

  // Verificar se houve erro
  if (!result.success) {
    // Erro por duplicidade de nome ou endereço
    if (result.code === "duplicate" && result.field) {
      return {
        status: "invalid",
        values,
        fieldErrors: {
          [result.field]: [`${result.field}Duplicate`],
        },
      };
    }
    // Erro desconhecido
    return { status: "error", values, code: "createFailed" };
  }

  // Revalidar cache da lista de unidades
  revalidatePath(ROUTES.units.list);
  // Sucesso
  return { status: "success", unitId: result.id, name: parsed.data.name };
}
