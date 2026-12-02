"use client";

import { useRouter } from "next/navigation";
import { useActionState } from "react";

import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Button } from "@/ui/primitives/button";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import PasswordField from "@/ui/shared/form/password-field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { loginAction, LoginState } from "../../actions/login.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";

/**
 * Estado inicial do formulário de login.
 */
const initialState: LoginState = { status: "idle", email: "" };

/**
 * Formulário de login.
 *
 * @see https://supabase.com/library/docs/nextjs/password-based-auth
 */
export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  // Textos
  const texts = useTranslations("core");

  const router = useRouter(); // Hook do Next.js para navegação
  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  const [state, formAction] = useActionState(async (prevState: LoginState, formData: FormData): Promise<LoginState> => {
    // Repassar parâmetro next da URL para a action validar
    formData.set("next", new URLSearchParams(window.location.search).get("next") ?? "");

    // Executar action de login
    const result = await loginAction(prevState, formData);

    if (result.status === "success") {
      // Notificação de sucesso
      toast.add({
        type: "success",
        title: texts("auth.login.success.title"),
        description: texts("auth.login.success.message"),
      });
      // Redirecionar para a página de destino
      router.push(result.redirectTo);
    } else if (result.status === "error") {
      // Notificação de erro
      const { title, description } = getErrorMessage(result.code);
      toast.add({
        type: "error",
        title,
        description,
      });
    }

    return result;
  }, initialState);

  // Erros de validação por campo
  const fieldErrors = state.status === "invalid" ? state.fieldErrors : undefined;
  const emailError = getValidationMessage(fieldErrors?.email?.[0]);
  const passwordError = getValidationMessage(fieldErrors?.password?.[0]);

  // Erro para o Alert
  const errorDescription = state.status === "error" ? getErrorMessage(state.code).description : null;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {/* Alert Erro */}
      {errorDescription && (
        <Alert variant="destructive">
          <HugeiconsIcon icon={ICONS.feedback.error} />
          <AlertTitle>{texts("auth.login.error.title")}</AlertTitle>
          <AlertDescription>{errorDescription}</AlertDescription>
        </Alert>
      )}

      <form action={formAction}>
        <FieldGroup>
          {/* Campo E-mail ------------------------------------------------- */}
          <TextField
            name="email" //
            type="email"
            label={texts("auth.fields.email.label")}
            autoComplete="email"
            placeholder={texts("auth.fields.email.placeholder")}
            defaultValue={state.email}
            error={emailError}
            required
          />

          {/* Campo Senha -------------------------------------------------- */}
          <PasswordField
            name="password" //
            label={texts("auth.fields.password.label")}
            labelButton={
              <Button variant="link" render={<Link href={ROUTES.auth.forgotPassword} />}>
                {texts("auth.forgotPassword.label")}
              </Button>
            }
            autoComplete="current-password"
            error={passwordError}
            required
          />

          {/* Botão Login -------------------------------------------------- */}
          <Field>
            <SubmitButton loadingLabel={texts("auth.login.submit.loading")}>
              <span>{texts("auth.login.submit.label")}</span>
            </SubmitButton>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
