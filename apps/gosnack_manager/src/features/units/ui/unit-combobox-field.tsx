"use client";

import { ComboBoxField } from "@/ui/shared/form/combobox-field";
import { useTranslations } from "next-intl";
import { useUnitOptions } from "../hooks/use-unit-options";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link UnitComboBoxField}.
 */
interface UnitComboBoxFieldProps {
  /** Nome do campo no {@link FormData}. Por padrão, `school_unit_id`. */
  name?: string;

  /** Rótulo do campo. Por padrão, "Unidade". */
  label?: string;

  /** Valor padrão. */
  defaultValue?: string;

  /** Mensagem de erro de validação. */
  error?: string;

  /** Se o campo é obrigatório. */
  required?: boolean;

  /** Se o campo está desabilitado. */
  disabled?: boolean;

  /** Listar apenas unidades ativas. */
  onlyActive?: boolean;
}

/* Component ---------------------------------------------------------------- */
/**
 * Campo de seleção de unidades escolares, com carregamento próprio.
 */
export function UnitComboBoxField({ name = "school_unit_id", label, onlyActive, error, ...props }: UnitComboBoxFieldProps) {
  // Hooks
  const texts = useTranslations("core.entities.unit");
  const units = useUnitOptions({ onlyActive }); // Carregar unidades

  return (
    <ComboBoxField
      name={name}
      label={label ?? texts("fullSingular")}
      placeholder={texts("actions.select.placeholder")}
      loadingPlaceholder={texts("actions.select.loading")}
      empty={texts("actions.list.error.empty.title")}
      loading={units.status === "loading"}
      options={units.status === "success" ? units.options : []}
      // Erro:
      error={(error ?? units.status === "error") ? texts("actions.list.error.title") : undefined}
      {...props}
    />
  );
}
