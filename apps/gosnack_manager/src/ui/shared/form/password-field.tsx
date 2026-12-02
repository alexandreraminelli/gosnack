import { ICONS } from "@/core/constants/icons";
import { Field, FieldError, FieldLabel } from "@/ui/primitives/field";
import { InputGroup, InputGroupButton, InputGroupInput } from "@/ui/primitives/input-group";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link PasswordField}.
 */
type PasswordFieldProps = Omit<React.ComponentProps<typeof InputGroupInput>, "id" | "type"> & {
  /** Label do campo. */
  label: string;

  /** Botão exibido ao lado do Field */
  labelButton?: React.ReactNode;

  /** Mensagem de erro */
  error?: string;
};

/* Component ---------------------------------------------------------------- */
/**
 * Campo de senha com funcionalidade de ocultar/exibir.
 */
export default function PasswordField({ label, error, labelButton, ...inputProps }: PasswordFieldProps) {
  const id = useId(); // ID do HTML
  const texts = useTranslations("core.auth.fields.password");

  // Estado da visibilidade da senha
  const [isVisible, setIsVisible] = useState(false);

  /** Rótulo do botão. */
  const buttonLabel = isVisible ? texts("hide") : texts("show");
  /** Ícone do botão. */
  const icon = isVisible ? ICONS.auth.password.show : ICONS.auth.password.hide;

  /**
   * Função para alternar a visibilidade da senha.
   */
  function handleToggleVisibility(event: React.MouseEvent<HTMLButtonElement>) {
    // Previne o comportamento padrão do botão
    event.preventDefault();

    // Evitar propagação do clique para elementos pai
    event.stopPropagation();

    // Alterna o estado de visibilidade
    setIsVisible(!isVisible);
  }

  return (
    <Field>
      {/* Label */}
      {labelButton ? (
        // Botão de Esqueci a Senha
        <div className="flex justify-between">
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          {labelButton}
        </div>
      ) : (
        // Sem botão, apenas label
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
      )}

      {/* Input */}
      <InputGroup>
        {/* Input de Texto */}
        <InputGroupInput
          id={id}
          type={isVisible ? "text" : "password"} // visibilidade
          aria-invalid={!!error}
          {...inputProps}
        />

        {/* Botão mostrar/ocultar senha */}
        <InputGroupButton type="button" onClick={handleToggleVisibility} aria-label={buttonLabel}>
          <HugeiconsIcon icon={icon} />
          <span className="sr-only">{buttonLabel}</span>
        </InputGroupButton>
      </InputGroup>

      {/* Error */}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
