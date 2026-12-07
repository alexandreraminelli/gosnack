"use client";

import { ROUTES } from "@/core/constants/navigation/routes";
import { useFormAction } from "@/core/hooks/use-form-action";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { Button } from "@/ui/primitives/button";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import PasswordField from "@/ui/shared/form/password-field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { loginAction, LoginState } from "../../actions/login.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";

/**
 * Formulário de login.
 *
 * @see https://supabase.com/library/docs/nextjs/password-based-auth
 */
export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  // Traduções
  const texts = useTranslations("core");
  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  const router = useRouter(); // Router do NextJS

  // Action
  const { action, fieldErrors, errorCode, values } = useFormAction<LoginState>(
    loginAction, // Action
    { status: "idle" }, // Estado inicial
    {
      // Callback de sucesso:
      onSuccess: (state) => {
        // Mensagem de sucesso
        toast.add({
          type: "success",
          title: texts("auth.login.success.title"),
          description: texts("auth.login.success.message"),
        });
        // Redirecionar para a página de destino
        router.push(state.redirectTo);
      },
    },
  );

  // Obter mensagem de erro
  const error = errorCode ? getErrorMessage(errorCode) : undefined;

  return (
    <div className={cn(className)} {...props}>
      <form action={action}>
        <FieldGroup>
          {/* Alert Erro */}
          {error && <ErrorAlert title={texts("auth.login.error.title")} description={error.description} />}

          {/* Campo E-mail ------------------------------------------------- */}
          <TextField
            name="email"
            type="email"
            label={texts("auth.fields.email.label")}
            autoComplete="email"
            placeholder={texts("auth.fields.email.placeholder")}
            defaultValue={values?.email} // preservar valor digitado
            error={getValidationMessage(fieldErrors?.email)}
            required
          />

          {/* Campo Senha -------------------------------------------------- */}
          <PasswordField
            name="password"
            label={texts("auth.fields.password.label")}
            labelButton={
              // Botão "Esqueci minha senha"
              <Button variant="link" nativeButton={false} render={<Link href={ROUTES.auth.forgotPassword} />}>
                {texts("auth.forgotPassword.label")}
              </Button>
            }
            autoComplete="current-password"
            error={getValidationMessage(fieldErrors?.password)}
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
