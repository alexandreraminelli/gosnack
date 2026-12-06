"use client";

import { SchoolUnit } from "@/domains/units";
import { DialogClose } from "@/ui/primitives/dialog";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { updateUnitAction, UpdateUnitState } from "../../actions/update-unit.action";
import { useUpdateUnitFeedback } from "../../hooks/use-update-unit-feedback";
import { UnitFormFields } from "../forms/unit-form-fields";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link EditUnitForm}.
 */
interface EditUnitFormProps {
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
  const [state, action] = useActionState<UpdateUnitState, FormData>(
    // Fixar ID da unidade como primeiro argumento da action
    updateUnitAction.bind(null, unit.id),
    { status: "idle" }, // Estado inicial
  );
  useUpdateUnitFeedback(state, onSuccess); // Feedback de sucesso

  // Após um erro, preservar o que foi digitado; senão, mostra os dados atuais
  const values = "values" in state ? state.values : { name: unit.name, address: unit.address };
  const fieldErrors = state.status === "invalid" ? state.fieldErrors : undefined;

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {state.status === "error" && (
          // TODO(Error): Extrair Alert para componente separado
          <ErrorAlert title={texts("entities.unit.actions.edit.error.title")} description={errorTexts(state.formError)} />
        )}

        {/* Fields --------------------------------------------------------- */}
        <UnitFormFields defaultValues={values} fieldErrors={fieldErrors} />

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
