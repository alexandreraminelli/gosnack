"use client";

import { useFormAction } from "@/core/hooks/use-form-action";
import { SchoolUnit } from "@/domains/units";
import { DialogClose } from "@/ui/primitives/dialog";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { useTranslations } from "next-intl";
import { updateUnitAction, UpdateUnitState } from "../../actions/update-unit.action";
import { UnitFormFields } from "../forms/unit-form-fields";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link EditUnitForm}.
 */
interface EditUnitFormProps {
  /** Unidade escolar a ser editada. */
  unit: SchoolUnit;
  /** Chamado quando a edição é salva. */
  onSuccess?: () => void;
}

/* Component ---------------------------------------------------------------- */
/**
 * Formulário de edição de nome e endereço da unidade.
 */
export function EditUnitForm({ unit, onSuccess }: EditUnitFormProps) {
  // Traduções
  const texts = useTranslations("core");
  const errorTexts = useTranslations("core.entities.unit.errors");

  // Action
  const { action, fieldErrors, errorCode, values } = useFormAction<UpdateUnitState>(
    updateUnitAction.bind(null, unit.id), // Fixar ID da unidade como primeiro argumento da action
    { status: "idle" }, // Estado inicial
    {
      // Feedback de sucesso:
      onSuccess: () => {
        toast.add({
          type: "success",
          title: texts("entities.unit.actions.edit.success.title"),
          description: texts("entities.unit.actions.edit.success.message"),
        });
        onSuccess?.(); // Chamar callback de sucesso
      },
      // Feedback de erro:
      onError: () => {
        toast.add({
          type: "error",
          title: texts("entities.unit.actions.edit.error.title"),
          description: texts("entities.unit.actions.edit.error.message"),
        });
      },
    },
  );

  /* Após erro, preservar os valores digitados
   Após sucesso, atualizar os valores com os do banco de dados */
  const formValues = values ?? { name: unit.name, address: unit.address };

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {errorCode && (
          // TODO(Error): Extrair Alert para componente separado
          <ErrorAlert title={texts("entities.unit.actions.edit.error.title")} description={errorTexts(errorCode)} />
        )}

        {/* Fields --------------------------------------------------------- */}
        <UnitFormFields defaultValues={formValues} fieldErrors={fieldErrors} />

        {/* Botões --------------------------------------------------------- */}
        <Field orientation="responsive">
          <SubmitButton loadingLabel={texts("entities.unit.actions.edit.loading")}>
            <span>{texts("actions.update")}</span>
          </SubmitButton>

          <DialogClose>{texts("actions.cancel")}</DialogClose>
        </Field>
      </FieldGroup>
    </form>
  );
}
