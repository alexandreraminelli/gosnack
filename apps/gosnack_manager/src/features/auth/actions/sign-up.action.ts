"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { safeNextPath } from "@/core/lib/safe-next-path";
import { createClient } from "@/core/supabase/server";
import { AuthErrorCode, signUpSchema, signUpWithPassword } from "@/domains/auth";
import z from "zod";

/* Types -------------------------------------------------------------------- */

/**
 * Tipagem para os valores do formulário de cadastro.
 */
type SignUpValues = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
};

/**
 * Tipagem para os campos do formulário de cadastro.
 */
type SignUpField = keyof typeof signUpSchema.shape;

/* State -------------------------------------------------------------------- */
/**
 * Estado do processo de cadastro.
 */
export type SignUpState = FormState<
  SignUpValues, // valores do form
  SignUpField, // campos do form
  AuthErrorCode, // códigos de erro
  { redirectTo: string } // valores de sucesso
>;

/* Action ------------------------------------------------------------------- */
/**
 * Ação de cadastro.
 *
 * @param _prevState Estado anterior do cadastro.
 * @param formData Dados do formulário de cadastro.
 * @returns Novo estado do cadastro.
 */
export async function signUpAction(_prevState: SignUpState, formData: FormData): Promise<SignUpState> {
  // Não fazer nada se não estiver em modo dev
  if (process.env.NODE_ENV !== "development") return { status: "idle" };

  // Extrair dados do formulário
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const firstName = String(formData.get("firstName") ?? "");
  const lastName = String(formData.get("lastName") ?? "");
  const role = String(formData.get("role") ?? "");
  const next = formData.get("next");
  const values: SignUpValues = { firstName, lastName, role, email };

  // Validar formulário
  const parsed = signUpSchema.safeParse({ email, password, firstName, lastName, role });
  if (!parsed.success) {
    return {
      status: "invalid",
      values,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // Executar cadastro com Supabase
  const supabase = await createClient();
  const { error } = await signUpWithPassword(supabase, parsed.data);

  // Erro
  if (error) return { status: "error", code: error, values };

  // Sucesso
  return {
    status: "success",
    redirectTo: safeNextPath(typeof next === "string" && next ? next : null, ROUTES.home),
  };
}
