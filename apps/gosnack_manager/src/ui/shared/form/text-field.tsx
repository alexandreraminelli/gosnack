import { Field, FieldError, FieldLabel } from "@/ui/primitives/field";
import { Input } from "@/ui/primitives/input";
import { useId } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link TextField}.
 */
type TextFieldProps = Omit<React.ComponentProps<typeof Input>, "id"> & {
  /** Rótulo do campo. */
  label: string;
  /** Mensagem de erro. */
  error?: string;
};

/* Component ---------------------------------------------------------------- */
/**
 * Campo de texto com label e mensagem de erro.
 */
export function TextField({ label, error, ...inputProps }: TextFieldProps) {
  const id = useId(); // ID do HTML

  return (
    <Field data-invalid={!!error}>
      {/* Label -------------------------------------------------------------*/}
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      {/* Input -------------------------------------------------------------*/}
      <Input id={id} type="text" aria-invalid={!!error} {...inputProps} />

      {/* Error -------------------------------------------------------------*/}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
