"use client";

import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { TextField } from "@/ui/shared/form/text-field";
import { useTranslations } from "next-intl";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link UnitFormFields}.
 */
interface UnitFormFieldsProps {
  defaultValues?: { name?: string; address?: string };
  fieldErrors?: Partial<Record<"name" | "address", string>>;
}

/* Component ---------------------------------------------------------------- */
/**
 * Campos de nome e endereço da unidade (cadastro e edição).
 *
 * @param defaultValues Valores padrão dos campos.
 * @param fieldErrors Erros de validação dos campos.
 */
export function UnitFormFields({ defaultValues, fieldErrors }: UnitFormFieldsProps) {
  const texts = useTranslations("core");
  const validation = useValidationMessage("core.entities.unit.validation");

  return (
    <>
      {/* Nome ------------------------------------------------------------- */}
      <TextField
        name="name" //
        label={texts("entities.unit.fields.name.label")}
        defaultValue={defaultValues?.name}
        error={validation(fieldErrors?.name)}
        maxLength={50}
        required
      />

      {/* Endereço --------------------------------------------------------- */}
      <TextField
        name="address" //
        label={texts("entities.unit.fields.address.label")}
        defaultValue={defaultValues?.address}
        error={validation(fieldErrors?.address)}
        maxLength={100}
        required
      />
    </>
  );
}
