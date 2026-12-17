import { FieldErrors } from "@/core/forms/form-state";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { EditCafeteriaFormValues } from "@/domains/cafeterias";
import { TextField } from "@/ui/shared/form/text-field";
import { useTranslations } from "next-intl";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link CafeteriaFormFields}.
 */
interface CafeteriaFormFieldsProps {
  defaultValues?: Partial<EditCafeteriaFormValues>;
  fieldErrors?: FieldErrors<"name" | "address">;
}

/* Component ---------------------------------------------------------------- */
/**
 * Campos compartilhados do formulário de cadastro e edição de lanchonetes.
 *
 * @param defaultValues Valores padrão dos campos.
 * @param fieldErrors Erros de validação dos campos.
 */
export function CafeteriaFormFields({ defaultValues, fieldErrors }: CafeteriaFormFieldsProps) {
  const texts = useTranslations("core");
  const validation = useValidationMessage("core.entities.cafeteria.validation");

  return (
    <>
      {/* Nome */}
      <TextField
        name="name" //
        label={texts("entities.cafeteria.fields.name.label")}
        defaultValue={defaultValues?.name}
        error={validation(fieldErrors?.name)}
        maxLength={50}
        required
      />

      {/* Localização */}
      <TextField
        name="location" //
        label={texts("entities.cafeteria.fields.location.label")}
        placeholder={texts("entities.cafeteria.fields.location.placeholder")}
        defaultValue={defaultValues?.name}
        error={validation(fieldErrors?.name)}
        maxLength={100}
        required
      />
    </>
  );
}
