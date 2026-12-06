"use client";

import { ICONS } from "@/core/constants/icons";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { createUnitAction, CreateUnitState } from "../../actions/create-unit.action";
import { useCreateUnitFeedback } from "../../hooks/use-create-unit-feedback";

/**
 * Formulário de cadastro de unidades.
 */
export function CreateUnitForm() {
  // Translations
  const texts = useTranslations("core");
  // Errors
  const unitValidation = useValidationMessage("core.entities.unit.validation");

  // Action
  const [state, action] = useActionState<CreateUnitState, FormData>(createUnitAction, { status: "idle" });
  useCreateUnitFeedback(state); // Feedback de sucesso

  // Erros
  const fieldErrors = state.status === "invalid" ? state.fieldErrors : undefined;
  const values = state.status === "invalid" || state.status === "error" ? state.values : undefined;
  const formError = state.status === "error" ? state : undefined;

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {formError && <ErrorAlert title={texts("entities.unit.actions.add.error")} description={formError.formError} />}

        {/* Nome ----------------------------------------------------------- */}
        <TextField
          name="name" //
          label={texts("entities.unit.fields.name.label")}
          defaultValue={values?.name}
          error={unitValidation(fieldErrors?.name)}
          maxLength={50}
          required
        />

        {/* Endereço ------------------------------------------------------- */}
        <TextField
          name="address" //
          label={texts("entities.unit.fields.address.label")}
          defaultValue={values?.address}
          error={unitValidation(fieldErrors?.address)}
          maxLength={100}
          required
        />

        {/* Buttons -------------------------------------------------------- */}
        <Field orientation="responsive">
          <SubmitButton loadingLabel={texts("entities.unit.actions.add.loading")}>
            <HugeiconsIcon icon={ICONS.actions.create} />
            <span>{texts("actions.create")}</span>
          </SubmitButton>
        </Field>
      </FieldGroup>
    </form>
  );
}
