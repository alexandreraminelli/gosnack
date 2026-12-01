"use client";

import { Field, FieldError, FieldGroup, FieldLabel } from "@/ui/primitives/field";
import { useTranslations } from "next-intl";
import { useActionState, useId } from "react";
import { createUnitAction, CreateUnitState } from "../../actions/create-unit.action";
import { Input } from "@/ui/primitives/input";
import { Button } from "@/ui/primitives/button";
import LoadingSpinner from "@/ui/shared/feedback/loading-spinner";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { HugeiconsIcon } from "@hugeicons/react";
import { ICONS } from "@/core/constants/icons";

/**
 * Formulário de cadastro de unidades.
 */
export function CreateUnitForm() {
  // Translations
  const texts = useTranslations("core");

  // IDs dos fields
  const nameId = useId();
  const addressId = useId();

  // Estado
  const [state, action, isLoading] = useActionState<CreateUnitState, FormData>(createUnitAction, {});

  /** Tradução de chave de erro vinda da action/schema. */
  const translateError = (key?: string) => (key ? texts(key as Parameters<typeof texts>[0]) : undefined);

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {state.formError && (
          <Alert variant="destructive">
            <HugeiconsIcon icon={ICONS.feedback.error} />
            <AlertTitle>{texts("auth.login.error.title")}</AlertTitle>
            <AlertDescription>{translateError(state.formError)}</AlertDescription>
          </Alert>
        )}

        {/* Nome --------------------------------------------------------- */}
        <Field data-invalid={!!state.fieldErrors?.name}>
          {/* Label */}
          <FieldLabel htmlFor={nameId}>{texts("entities.unit.fields.name.label")}</FieldLabel>
          {/* Input */}
          <Input id={nameId} name="name" type="text" defaultValue={state.values?.name} aria-invalid={!!state.fieldErrors?.name} maxLength={50} required />
          {/* Error */}
          {state.fieldErrors?.name && <FieldError>{translateError(state.fieldErrors.name)}</FieldError>}
        </Field>

        {/* Endereço ----------------------------------------------------- */}
        <Field data-invalid={!!state.fieldErrors?.name}>
          {/* Label */}
          <FieldLabel htmlFor={addressId}>{texts("entities.unit.fields.address.label")}</FieldLabel>
          {/* Input */}
          <Input id={addressId} name="address" type="text" defaultValue={state.values?.address} aria-invalid={!!state.fieldErrors?.address} maxLength={50} required />
          {/* Error */}
          {state.fieldErrors?.address && <FieldError>{translateError(state.fieldErrors.address)}</FieldError>}
        </Field>

        {/* Buttons -------------------------------------------------------- */}
        <Field orientation="responsive">
          {/* Submit */}
          <Button type="submit" disabled={isLoading}>
            {isLoading ? (
              <>
                <LoadingSpinner />
                <span>{texts("entities.unit.actions.add.loading")}</span>
              </>
            ) : (
              <span>{texts("actions.create")}</span>
            )}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
