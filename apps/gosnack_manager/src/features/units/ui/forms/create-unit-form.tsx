"use client";

import { ICONS } from "@/core/constants/icons";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Field, FieldGroup } from "@/ui/primitives/field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { TextField } from "@/ui/shared/form/text-field";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useActionState } from "react";
import { createUnitAction, CreateUnitState } from "../../actions/create-unit.action";
import { useCreateUnitFeedback } from "../../hooks/use-create-unit-feedback";
import { useValidationMessage } from "@/core/hooks/use-validation-message";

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
        {formError && (
          <Alert variant="destructive">
            <HugeiconsIcon icon={ICONS.feedback.error} />
            <AlertTitle>{texts("entities.unit.actions.add.error")}</AlertTitle>
            <AlertDescription>{formError.formError}</AlertDescription>
          </Alert>
        )}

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
