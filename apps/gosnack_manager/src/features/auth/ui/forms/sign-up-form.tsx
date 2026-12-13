"use client";

import { useFormAction } from "@/core/hooks/use-form-action";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import PasswordField from "@/ui/shared/form/password-field";
import { SelectField } from "@/ui/shared/form/select-field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { signUpAction, SignUpState } from "../../actions/sign-up.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";
// eslint-disable-next-line no-restricted-imports
import { useRoleOptions } from "@/features/profile";

/**
 * Formulário de criação de conta.
 *
 * Permite, em ambiente de desenvolvimento, criar uma conta de usuário para testes.
 *
 * @see https://supabase.com/library/docs/nextjs/password-based-auth
 */
export function SignUpForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  // Traduções
  const texts = useTranslations("core");
  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  const router = useRouter(); // Router do NextJS

  // Opções de funções
  const roleOptions = useRoleOptions();

  // Action
  const { action, fieldErrors, errorCode, values } = useFormAction<SignUpState>(
    signUpAction, // Action
    { status: "idle" }, // Estado inicial
    {
      // Callback de sucesso:
      onSuccess: (state) => {
        // Mensagem de sucesso
        toast.add({
          type: "success",
          title: texts("auth.signUp.success.title"),
          description: texts("auth.signUp.success.message"),
        });
        // Redirecionamento
        router.push(state.redirectTo);
      },
      // Callback de erro:
      onError: (state) => {
        // Mensagem de erro
        const { title, description } = getErrorMessage(state.code);
        toast.add({
          type: "error",
          title,
          description,
        });
      },
    },
  );

  //  Obter mensagem de erro
  const error = errorCode ? getErrorMessage(errorCode) : undefined;

  return (
    <div className={cn(className)} {...props}>
      <form action={action}>
        <FieldGroup>
          {/* Error Message ------------------------------------------------ */}
          {error && <ErrorAlert title={texts("auth.signUp.error.title")} description={error.description} />}

          {/* Campo Primeiro Nome ------------------------------------------ */}
          <TextField
            name="firstName" //
            label={texts("auth.fields.firstName.label")}
            placeholder={texts("auth.fields.firstName.placeholder")}
            type="text"
            autoComplete="given-name"
            error={getValidationMessage(fieldErrors?.firstName)}
            defaultValue={values?.firstName}
            required
          />

          {/* Campo Sobrenome ---------------------------------------------- */}
          <TextField
            name="lastName" //
            label={texts("auth.fields.lastName.label")}
            placeholder={texts("auth.fields.lastName.placeholder")}
            type="text"
            autoComplete="family-name"
            error={getValidationMessage(fieldErrors?.lastName)}
            defaultValue={values?.lastName}
            required
          />

          {/* Campo Papel -------------------------------------------------- */}
          <SelectField
            name="role" //
            label={texts("profile.role.label")}
            placeholder={texts("profile.role.placeholder")}
            options={roleOptions}
            defaultValue={values?.role}
            error={getValidationMessage(fieldErrors?.role)}
            required
          />

          {/* Campo Email -------------------------------------------------- */}
          <TextField
            name="email" //
            label={texts("auth.fields.email.label")}
            placeholder={texts("auth.fields.email.placeholder")}
            type="email"
            autoComplete="email"
            required
            error={getValidationMessage(fieldErrors?.email)}
            defaultValue={values?.email}
          />

          {/* Campo Senha -------------------------------------------------- */}
          <PasswordField
            name="password" //
            label={texts("auth.fields.password.label")}
            autoComplete="new-password"
            required
            error={getValidationMessage(fieldErrors?.password)}
          />

          {/* Botão De Submissão ------------------------------------------- */}
          <Field>
            <SubmitButton loadingLabel={texts("auth.signUp.submit.loading")}>
              <span>{texts("auth.signUp.submit.label")}</span>
            </SubmitButton>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}
