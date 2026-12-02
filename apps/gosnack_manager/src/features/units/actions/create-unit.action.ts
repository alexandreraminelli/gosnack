"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { createClient } from "@/core/supabase/server";
import { createUnit, createUnitSchema } from "@/domains/units";
import { revalidatePath } from "next/cache";

/* Types -------------------------------------------------------------------- */

/**
 * Tipagem para os valores do formulário de cadastro de unidades.
 */
type CreateUnitValues = {
  name: string;
  address: string;
};

/**
 * Tipagem para os erros de validação do formulário de cadastro de unidades.
 */
type CreateUnitFieldErrors = Partial<Record<keyof CreateUnitValues, string>>;

/* States ------------------------------------------------------------------- */
/**
 * Estado do cadastro de unidades.
 */
export type CreateUnitState =
  | { status: "idle" }
  | { status: "invalid"; values: CreateUnitValues; fieldErrors: CreateUnitFieldErrors }
  | {
      status: "error";
      values: CreateUnitValues;
      formError: "createFailed" | "forbidden";
    }
  | { status: "success"; unitId: string; name: string };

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
    name: String(formData.get("name") ?? ""),
    address: String(formData.get("address") ?? ""),
  };

  // Validar formulário
  const parsed = createUnitSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      values,
      formError: "createFailed",
    };
  }

  // Executar cadastro no Supabase
  const supabase = await createClient();
  const result = await createUnit(supabase, parsed.data);

  // Verificar se houve erro
  if (!result.success) {
    if (result.code === "duplicate" && result.field) {
      return result.field === "name"
        ? // Nome duplicado
          { status: "invalid", values, fieldErrors: { name: "nameDuplicate" } }
        : // Endereço duplicado
          { status: "invalid", values, fieldErrors: { address: "addressDuplicate" } };
    }
    return { status: "error", values, formError: "createFailed" };
  }

  // Redirecionar para a lista de unidades
  revalidatePath(ROUTES.units.list);
  // Retornar dados da unidade
  return { status: "success", unitId: result.id, name: parsed.data.name };
}
