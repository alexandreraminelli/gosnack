import { Field, FieldError, FieldLabel } from "@/ui/primitives/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/ui/primitives/select";
import { useId } from "react";

/* Types -------------------------------------------------------------------- */
/**
 * Opção de um {@link SelectField}.
 */
export type SelectOption<V extends string = string> = {
  /** Valor da opção. */
  value: V;
  /** Rótulo de texto exibido da opção. */
  label: string;
};

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link SelectField}.
 */
interface SelectFieldProps<V extends string> {
  /** Nome do campo no `FormData`. */
  name: string;

  /** Rótulo do campo. */
  label: string;

  /** Opções disponíveis. */
  options: readonly SelectOption<V>[];

  /** Texto exibido enquanto nada está selecionado. */
  placeholder?: string;

  /** Valor inicial (exemplo: o valor devolvido pela action após um erro). */
  defaultValue?: V;

  /** Mensagem de erro. */
  error?: string;

  /** Se o campo é obrigatório. */
  required?: boolean;

  /** Se o campo está desabilitado. */
  disabled?: boolean;
}

/* Component ---------------------------------------------------------------- */
/**
 * Campo de seleção com label e mensagem de erro.
 */
export function SelectField<V extends string>({ name, label, options, placeholder, defaultValue, error, required, disabled }: SelectFieldProps<V>) {
  const id = useId(); // ID do HTML

  return (
    <Field data-invalid={!!error}>
      {/* Label -------------------------------------------------------------*/}
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      {/* Select ------------------------------------------------------------*/}
      <Select
        key={defaultValue ?? ""} // remonta o Select quando o valor inicial muda (erro -> repopular / sucesso -> limpar)
        name={name}
        items={options}
        defaultValue={defaultValue}
        required={required}
        disabled={disabled}
      >
        {/* Trigger -------------------------------------------------------- */}
        <SelectTrigger id={id} aria-invalid={!!error}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        {/* Content -------------------------------------------------------- */}
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* Error ------------------------------------------------------------ */}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
