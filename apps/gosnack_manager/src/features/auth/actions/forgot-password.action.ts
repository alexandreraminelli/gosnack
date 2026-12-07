"use server";

import appEnvs from "@/core/config/env";
import { ROUTES } from "@/core/constants/navigation/routes";
import { FormState } from "@/core/forms/form-state";
import { createClient } from "@/core/supabase/server";
import { AuthErrorCode, forgotPassword, forgotPasswordSchema } from "@/domains/auth";
import { headers } from "next/headers";
import z from "zod";

/* Types -------------------------------------------------------------------- */
/**
 * Tipagem para os erros de campo do formulário de redefinição de senha.
 */
export type ForgotPasswordFieldErrors = Partial<Record<keyof typeof forgotPasswordSchema.shape, string>>;

/* State -------------------------------------------------------------------- */
/**
 * Estado da redefinição de senha.
 */
export type ForgotPasswordState = FormState<
  { email: string }, // valores do form
  keyof typeof forgotPasswordSchema.shape, // campos do form
  AuthErrorCode // códigos de erro
>;

/* Action ------------------------------------------------------------------- */
/**
 * Ação de redefinição de senha.
 *
 * @param _prevState Estado anterior da redefinição de senha.
 * @param formData Dados do formulário de redefinição de senha.
 * @returns Novo estado da redefinição de senha.
 */
export async function forgotPasswordAction(_prevState: ForgotPasswordState, formData: FormData): Promise<ForgotPasswordState> {
  // Extrair dados do formulário
  const email = String(formData.get("email") ?? "");

  // Validar formulário
  const parsed = forgotPasswordSchema.safeParse({ email });
  if (!parsed.success) {
    return {
      status: "invalid",
      values: { email },
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
    };
  }

  /*
   * URL do link do e-mail: passa pelo "/auth/confirm", que troca o token por uma sessão e depois leva o usuário para a tela de redefinição de senha.
   * Usa a origem da requisição.
   */
  const origin = (await headers()).get("origin") ?? appEnvs.appUrl;
  const redirectTo = `${origin}${ROUTES.auth.confirm}?next=${encodeURIComponent(ROUTES.auth.updatePassword)}`;

  // Executar ação de redefinição de senha com Supabase
  const supabase = await createClient();
  const { error } = await forgotPassword(supabase, { ...parsed.data, redirectTo });

  // Verificar se houve erro
  if (error) return { status: "error", values: { email }, code: error };

  // Sucesso
  return {
    status: "success",
  };
}
