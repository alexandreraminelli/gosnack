"use client";

import { useFormAction } from "@/core/hooks/use-form-action";
import { SchoolUnit } from "@/domains/units";
import { FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { ResponsiveOverlayFormFooter, useResponsiveOverlay } from "@/ui/shared/overlay/responsive-overlay-form";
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

  const { close } = useResponsiveOverlay(); // Fechar overlay

  // Action
  const { action, fieldErrors, errorCode, values } = useFormAction<UpdateUnitState>(
    updateUnitAction.bind(null, unit.id), // Fixar ID da unidade como primeiro argumento da action
    { status: "idle" }, // Estado inicial
    {
      // Callback de sucesso:
      onSuccess: () => {
        toast.add({
          type: "success",
          title: texts("entities.unit.actions.edit.success.title"),
          description: texts("entities.unit.actions.edit.success.message"),
        });
        onSuccess?.(); // Chamar callback de sucesso
        close(); // Fechar overlay
      },
      // Callback de erro:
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
        {errorCode && <ErrorAlert title={texts("entities.unit.actions.edit.error.title")} description={errorTexts(errorCode)} />}

        {/* Fields --------------------------------------------------------- */}
        <UnitFormFields defaultValues={formValues} fieldErrors={fieldErrors} />

        {/* Botões --------------------------------------------------------- */}
        <ResponsiveOverlayFormFooter cancelLabel={texts("actions.cancel")}>
          {/* Botão de enviar */}
          <SubmitButton loadingLabel={texts("entities.unit.actions.edit.loading")}>
            <span>{texts("actions.update")}</span>
          </SubmitButton>
        </ResponsiveOverlayFormFooter>
      </FieldGroup>
    </form>
  );
}
