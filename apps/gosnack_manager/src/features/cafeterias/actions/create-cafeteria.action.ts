"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { createClient } from "@/core/supabase/server";
import { CafeteriaInsert, createCafeteria, CreateCafeteriaField, CreateCafeteriaFormValues, createCafeteriaSchema } from "@/domains/cafeterias";
import { revalidatePath } from "next/cache";
import z from "zod";

/* State -------------------------------------------------------------------- */
/**
 * Estado do cadastro de lanchonetes.
 */
export type CreateCafeteriaState = FormState<
  CreateCafeteriaFormValues, // valores do form
  CreateCafeteriaField, // campos do form
  "createFailed", // códigos de erro
  { cafeteriaId: string; name: string } // valores de sucesso
>;

/* Action ------------------------------------------------------------------- */
/**
 * Server action para criar uma lanchonete.
 *
 * @param _prev Estado anterior do cadastro de lanchonetes.
 * @param formData Dados do formulário de cadastro de lanchonetes.
 *
 * @return Novo estado do cadastro de lanchonetes.
 */
export async function createCafeteriaAction(_prev: CreateCafeteriaState, formData: FormData): Promise<CreateCafeteriaState> {
  // Extrair dados do formulário
  const values = {
    school_unit_id: String(formData.get("school_unit_id") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    location: String(formData.get("location") ?? "").trim(),
  } satisfies CafeteriaInsert;

  // Validar formulário
  const parsed = createCafeteriaSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "invalid",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  // Executar função na API do Supabase
  const supabase = await createClient();
  const result = await createCafeteria(supabase, parsed.data);

  // Verificar se houve erro
  if (!result.success) {
    switch (result.code) {
      // Duplicidade do nome na mesma unidade
      case "duplicate":
        return {
          status: "invalid",
          values,
          fieldErrors: {
            [result.field]: [`${result.field}Duplicate`],
          },
        };
      // Erro unidade não encontrada
      case "unitNotFound":
        return {
          status: "error",
          values,
          code: "createFailed",
        };
      // Erro desconhecido
      default:
        return { status: "error", values, code: "createFailed" };
    }
  }

  // Sucesso
  revalidatePath(ROUTES.cafeterias.list); // Revalidar cache do NextJS
  return { status: "success", cafeteriaId: result.id, name: parsed.data.name };
}
