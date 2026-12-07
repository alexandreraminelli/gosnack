"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { safeNextPath } from "@/core/lib/safe-next-path";
import { createClient } from "@/core/supabase/server";
import { AuthErrorCode, loginSchema, signInWithPassword } from "@/domains/auth";
import z from "zod";

/* Types -------------------------------------------------------------------- */

/**
 * Tipagem para os valores do formulário de login.
 */
type LoginValues = { email: string };

/**
 * Tipagem para os campos do formulário de login.
 */
type LoginField = keyof typeof loginSchema.shape;

/* State -------------------------------------------------------------------- */
/**
 * Estado do login.
 */
export type LoginState = FormState<
  LoginValues, // valores do form
  LoginField, // campos do form
  AuthErrorCode, // códigos de erro
  { redirectTo: string } // valores de sucesso
>;

/* Action ------------------------------------------------------------------- */
/**
 * Server Action para realizar o login do usuário.
 *
 * @param _prevState Estado anterior do login.
 * @param formData Dados do formulário de login.
 * @returns Novo estado do login.
 */
export async function loginAction(_prevState: LoginState, formData: FormData): Promise<LoginState> {
  // Extrair dados do formulário
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = formData.get("next");

  // Preservar e-mail digitado em caso de erro
  const values: LoginValues = { email };

  // Validar dados do formulário
  const parsed = loginSchema.safeParse({ email, password });
  if (!parsed.success) {
    return {
      status: "invalid",
      values,
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  // Executar login com Supabase
  const supabase = await createClient();
  const { error } = await signInWithPassword(supabase, parsed.data);

  // Em caso de erro
  if (error) return { status: "error", values, code: error };

  // Em caso de sucesso
  return {
    status: "success",
    redirectTo: safeNextPath(typeof next === "string" && next ? next : null, ROUTES.home),
  };
}
