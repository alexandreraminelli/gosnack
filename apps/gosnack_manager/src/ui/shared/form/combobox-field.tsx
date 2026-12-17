import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/ui/primitives/combobox";
import { Field, FieldError, FieldLabel } from "@/ui/primitives/field";
import { InputGroupAddon } from "@/ui/primitives/input-group";
import { Spinner } from "@/ui/primitives/spinner";
import { useId } from "react";

/* Types -------------------------------------------------------------------- */
/**
 * Opção de um {@link ComboBoxField}.
 */
export type ComboBoxOption<V extends string = string> = {
  /** Valor da opção. */
  value: V;
  /** Rótulo de texto exibido da opção. */
  label: string;
};

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ComboBoxField}.
 */
interface ComboBoxFieldProps<V extends string> {
  /** Nome do campo no {@link FormData}. */
  name: string;

  /** Rótulo do campo. */
  label: string;

  /** Opções disponíveis. */
  options: readonly ComboBoxOption<V>[];

  /** Texto exibido enquanto não há opção selecionada. */
  placeholder?: string;

  /** Se as opções estão sendo carregadas.
   * Desabilita o campo e exibe {@link loadingPlaceholder}.
   */
  loading?: boolean;

  /** Placeholder exibido durante o carregamento. */
  loadingPlaceholder?: string;

  /** Texto quando a pesquisa no combobox não retorna valor. */
  empty: string;

  /** Valor inicial.
   * Exemplo: valor devolvido pela action após um erro ao submeter o form. */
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
 * {@link Combobox} com label e mensagem de erro.
 */
export function ComboBoxField<V extends string>({ disabled, empty, label, name, options, defaultValue, error, placeholder, required, loading = false, loadingPlaceholder }: ComboBoxFieldProps<V>) {
  const id = useId(); // ID do HTML

  // Valor selecionado
  const selected = options.find((option) => option.value === defaultValue) ?? null;

  return (
    <Field data-invalid={!!error} aria-busy={loading} aria-disabled={disabled}>
      {/* Label ------------------------------------------------------------ */}
      <FieldLabel htmlFor={id}>{label}</FieldLabel>

      {/* ComboBox --------------------------------------------------------- */}
      <Combobox
        key={`${defaultValue ?? ""}:${loading}`} // remontar Combobox quando o valor inicial muda
        name={name}
        items={options}
        itemToStringValue={(option) => option.value} // mapear objeto para label
        defaultValue={selected} // valor inicial
        required={required}
        disabled={disabled || loading} // desabilitar durante carregamento
      >
        {/* Input */}
        <ComboboxInput
          // Placeholder normal ou de carregamento
          placeholder={loading ? (loadingPlaceholder ?? placeholder) : placeholder}
        >
          {/* Indicador de carregamento */}
          {loading && (
            <InputGroupAddon>
              <Spinner />
            </InputGroupAddon>
          )}
        </ComboboxInput>

        {/* Content */}
        <ComboboxContent>
          {/* Empty */}
          <ComboboxEmpty>{empty}</ComboboxEmpty>

          {/* Lista de opções */}
          <ComboboxList>
            {(option: ComboBoxOption<V>) => (
              <ComboboxItem key={option.value} value={option}>
                {option.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>

      {/* Error ------------------------------------------------------------ */}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  );
}
