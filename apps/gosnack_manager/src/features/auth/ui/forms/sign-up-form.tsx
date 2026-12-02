"use client";

import { useActionState, useId } from "react";

import { ICONS } from "@/core/constants/icons";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { cn } from "@/core/lib/utils";
import { USER_ROLES } from "@/domains/auth";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/ui/primitives/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/ui/primitives/select";
import { toast } from "@/ui/primitives/toast";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import PasswordField from "../../../../ui/shared/form/password-field";
import { signUpAction, SignUpState } from "../../actions/sign-up.action";
import { useAuthErrorMessage } from "../../hooks/use-auth-error-message";

/**
 * Estado inicial do formulário de cadastro.
 */
const initialState: SignUpState = { status: "idle", email: "" };

/**
 * Formulário de criação de conta.
 *
 * Permite, em ambiente de desenvolvimento, criar uma conta de usuário para testes.
 *
 * @see https://supabase.com/library/docs/nextjs/password-based-auth
 */
export function SignUpForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  // Textos
  const texts = useTranslations("core");

  // IDs dos fields
  const passwordId = useId();
  const roleId = useId();

  // Opções de funções
  const roleItems = USER_ROLES.map((role) => ({
    value: role,
    label: texts(`profile.role.options.${role}.singular`),
  }));

  const router = useRouter();

  const getValidationMessage = useValidationMessage();
  const getErrorMessage = useAuthErrorMessage();

  const [state, formAction] = useActionState(async (prevState: SignUpState, formData: FormData): Promise<SignUpState> => {
    // Repassar parâmetro next da URL para a action validar
    formData.set("next", new URLSearchParams(window.location.search).get("next") ?? "");

    // Executar action de cadastro
    const result = await signUpAction(prevState, formData);

    if (result.status === "success") {
      // Notificação de sucesso
      toast.add({
        type: "success",
        title: texts("auth.signUp.success.title"),
        description: texts("auth.signUp.success.message"),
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

    return result; // Retornar o novo estado do formulário
  }, initialState);

  // Erros de validação por campo
  const fieldErrors = state.status === "invalid" ? state.fieldErrors : undefined;
  const emailError = getValidationMessage(fieldErrors?.email?.[0]);
  const passwordError = getValidationMessage(fieldErrors?.password?.[0]);
  const firstNameError = getValidationMessage(fieldErrors?.firstName?.[0]);
  const lastNameError = getValidationMessage(fieldErrors?.lastName?.[0]);
  const roleError = getValidationMessage(fieldErrors?.role?.[0]);

  // Erro para o Alert
  const errorDescription = state.status === "error" ? getErrorMessage(state.code).description : null;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {/* Alert Erro */}
      {errorDescription && (
        <Alert variant="destructive">
          <HugeiconsIcon icon={ICONS.feedback.error} />
          <AlertTitle>{texts("auth.signUp.error.title")}</AlertTitle>
          <AlertDescription>{errorDescription}</AlertDescription>
        </Alert>
      )}

      <form action={formAction}>
        <FieldGroup>
          {/* Campo Primeiro Nome ------------------------------------------ */}
          <TextField
            name="firstName" //
            label={texts("auth.fields.firstName.label")}
            placeholder={texts("auth.fields.firstName.placeholder")}
            type="text"
            autoComplete="given-name"
            error={firstNameError}
            required
          />

          {/* Campo Sobrenome ---------------------------------------------- */}
          <TextField
            name="lastName" //
            label={texts("auth.fields.lastName.label")}
            placeholder={texts("auth.fields.lastName.placeholder")}
            type="text"
            autoComplete="family-name"
            error={lastNameError}
            required
          />

          {/* Campo Papel -------------------------------------------------- */}
          <Field>
            {/* Label */}
            <FieldLabel htmlFor={roleId}>{texts("profile.role.label")}</FieldLabel>

            {/* Select */}
            <Select items={roleItems} name="role">
              {/* Trigger */}
              <SelectTrigger>
                <SelectValue placeholder={texts("profile.role.placeholder")} />
              </SelectTrigger>

              {/* Content */}
              <SelectContent>
                <SelectGroup>
                  {roleItems.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Error */}
            {roleError && <FieldError>{roleError}</FieldError>}
          </Field>

          {/* Campo Email -------------------------------------------------- */}
          <TextField
            name="email" //
            label={texts("auth.fields.email.label")}
            placeholder={texts("auth.fields.email.placeholder")}
            type="email"
            autoComplete="email"
            required
            error={emailError}
          />

          {/* Campo Senha -------------------------------------------------- */}
          <Field>
            {/* Label */}
            <FieldLabel htmlFor={passwordId}>{texts("auth.fields.password.label")}</FieldLabel>
            {/* Input */}
            <PasswordField id={passwordId} name="password" autoComplete="new-password" required />
            {/* Label */}
            {passwordError && <FieldError>{passwordError}</FieldError>}
          </Field>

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
