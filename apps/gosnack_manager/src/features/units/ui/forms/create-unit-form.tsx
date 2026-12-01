"use client";

import { ICONS } from "@/core/constants/icons";
import { useTranslateKey } from "@/core/hooks/use-translate-key";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { Field, FieldGroup } from "@/ui/primitives/field";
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
  const translate = useTranslateKey();

  // Action
  const [state, action] = useActionState<CreateUnitState, FormData>(createUnitAction, { status: "idle" });
  useCreateUnitFeedback(state); // Feedback de sucesso

  // Só existe erro quando o estado é "error"
  const error = state.status === "error" ? state : undefined;

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {error && (
          <Alert variant="destructive">
            <HugeiconsIcon icon={ICONS.feedback.error} />
            <AlertTitle>{texts("entities.unit.actions.add.error")}</AlertTitle>
            <AlertDescription>{translate(error.formError)}</AlertDescription>
          </Alert>
        )}

        {/* Nome ----------------------------------------------------------- */}
        <TextField
          name="name" //
          label={texts("entities.unit.actions.add.label")}
          defaultValue={error?.values?.name}
          error={translate(error?.fieldErrors?.name)}
          maxLength={50}
          required
        />

        {/* Endereço ------------------------------------------------------- */}
        <TextField
          name="address" //
          label={texts("entities.unit.fields.address.label")}
          defaultValue={error?.values?.address}
          error={translate(error?.fieldErrors?.address)}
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
