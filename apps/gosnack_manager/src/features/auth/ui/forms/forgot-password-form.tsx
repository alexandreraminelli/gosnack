"use client";

import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useFormAction } from "@/core/hooks/use-form-action";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { forgotPasswordAction, ForgotPasswordState } from "../../actions/forgot-password.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";
import { Button } from "@/ui/primitives/button";

/**
 * Formulário de recuperação de senha.
 */
export function ForgotPasswordForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const texts = useTranslations("core"); // Traduções

  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  // Action
  const { state, action, fieldErrors, errorCode, values } = useFormAction<ForgotPasswordState>(
    forgotPasswordAction, // Action
    { status: "idle" }, // Estado inicial
    {
      // Callback de erro:
      onError: (state) => {
        const { title, description } = getErrorMessage(state.code);
        toast.add({ type: "error", title, description });
      },
    },
  );

  // Sucesso: troca o formulário por uma mensagem neutra
  if (state.status === "success") {
    return (
      <div className={cn("flex flex-col gap-6 mt-6", className)} {...props}>
        <Alert>
          <HugeiconsIcon icon={ICONS.feedback.success} />
          <AlertTitle>{texts("auth.forgotPassword.success.title")}</AlertTitle>
          <AlertDescription>{texts("auth.forgotPassword.success.message")}</AlertDescription>
        </Alert>

        <Link href={ROUTES.auth.login} className="text-center text-sm underline underline-offset-4">
          {texts("auth.backToLogin")}
        </Link>
      </div>
    );
  }

  // Mensagens de erro
  const error = errorCode ? getErrorMessage(errorCode) : undefined;

  return (
    <div className={cn(className)} {...props}>
      {/* Form */}
      <form action={action}>
        <FieldGroup>
          {/* Alert Erro --------------------------------------------------- */}
          {error && (
            <Alert>
              <HugeiconsIcon icon={ICONS.feedback.error} />
              <AlertTitle>{texts("auth.forgotPassword.error.title")}</AlertTitle>
              <AlertDescription>{error.description}</AlertDescription>
            </Alert>
          )}

          {/* Campo E-mail ------------------------------------------------- */}
          <TextField
            name="email" //
            type="email"
            autoComplete="email"
            required
            label={texts("auth.fields.email.label")}
            defaultValue={values?.email}
            error={getValidationMessage(fieldErrors?.email)}
          />

          {/* Botões ------------------------------------------------------- */}
          <Field orientation="vertical">
            {/* Botão Enviar ----------------------------------------------- */}
            <SubmitButton loadingLabel={texts("auth.forgotPassword.submit.loading")}>
              <span>{texts("auth.forgotPassword.submit.label")}</span>
            </SubmitButton>

            {/* Voltar para o login ---------------------------------------- */}
            <Button variant="ghost" nativeButton={false} render={<Link href={ROUTES.auth.login} />}>
              {texts("auth.backToLogin")}
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
