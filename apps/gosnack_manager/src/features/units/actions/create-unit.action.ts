"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { createClient } from "@/core/supabase/server";
import { createUnit, createUnitSchema } from "@/domains/units";
import { revalidatePath } from "next/cache";
import z from "zod";

/* States ------------------------------------------------------------------- */
/**
 * Estado do cadastro de unidades.
 */
export type CreateUnitState =
  | { status: "idle" }
  | { status: "success"; unitId: string; name: string }
  | {
      status: "error";
      formError?: string;
      fieldErrors?: Partial<Record<"name" | "address", string>>;
      values?: { name: string; address: string };
    };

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
    const flat = z.flattenError(parsed.error).fieldErrors;
    return {
      status: "error",
      values,
      fieldErrors: {
        name: flat.name?.[0],
        address: flat.address?.[0],
      },
    };
  }

  // Executar cadastro no Supabase
  const supabase = await createClient();
  const result = await createUnit(supabase, parsed.data);

  // Verificar se houve erro
  if (!result.ok) {
    if (result.code === "duplicate" && result.field) {
      return { status: "error", values, fieldErrors: { [result.field]: `entities.unit.validation.${result.field}Duplicate` } };
    }
    return { status: "error", values, formError: "entities.unit.errors.createFailed" };
  }

  // Redirecionar para a lista de unidades
  revalidatePath(ROUTES.units.list);
  // Retornar dados da unidade
  return { status: "success", unitId: result.id, name: parsed.data.name };
}
