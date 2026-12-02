"use client";

import { useActionState } from "react";

import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Button } from "@/ui/primitives/button";
import { Field, FieldGroup } from "@/ui/primitives/field";
import PasswordField from "@/ui/shared/form/password-field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { loginAction, LoginState } from "../../actions/login.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";
import { useLoginFeedback } from "../../hooks/use-login-feedback";

/**
 * Formulário de login.
 *
 * @see https://supabase.com/library/docs/nextjs/password-based-auth
 */
export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  // Textos
  const texts = useTranslations("core");

  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  // Action
  const [state, formAction] = useActionState<LoginState, FormData>(
    loginAction, // Ação de login
    { status: "idle", email: "" }, // Estado inicial
  );
  useLoginFeedback(state); // Feedback de sucesso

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
