"use client";

import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useFormAction } from "@/core/hooks/use-form-action";
import { FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { ResponsiveOverlayFormFooter, useResponsiveOverlay } from "@/ui/shared/overlay/responsive-overlay-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { createUnitAction, CreateUnitState } from "../../actions/create-unit.action";
import { UnitFormFields } from "./unit-form-fields";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link CreateUnitForm}.
 */
interface CreateUnitFormProps {
  /** Callback quando a criação é concluída com sucesso. */
  onSuccess?: () => void;
}

/* Component ---------------------------------------------------------------- */
/**
 * Formulário de cadastro de unidades.
 */
export function CreateUnitForm({ onSuccess }: CreateUnitFormProps) {
  // Translations
  const texts = useTranslations("core");
  const errorTexts = useTranslations("core.entities.unit.errors");

  const router = useRouter(); // NextJS Router
  const { close } = useResponsiveOverlay(); // Fechar overlay

  // Executar action
  const { action, fieldErrors, errorCode, values } = useFormAction<CreateUnitState>(
    createUnitAction, // Action
    { status: "idle" }, // Estado inicial
    {
      // Feedback de sucesso
      onSuccess: (state) => {
        toast.add({
          type: "success",
          title: texts("entities.unit.actions.add.success"),
          actionProps: {
            children: texts("entities.unit.actions.view.label"),
            onClick: () => router.push(ROUTES.units.details(state.unitId)),
          },
        });
        onSuccess?.(); // Chamar callback de sucesso
        close(); // Fechar overlay
      },
      // Feedback de erro
      onError: () => {
        toast.add({
          type: "error",
          title: texts("entities.unit.actions.add.error"),
        });
      },
    },
  );

  /* Após erro, preservar os valores digitados
   * Após sucesso, limpar o form
   */
  const formValues = values ?? { name: "", address: "" };

  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {errorCode && <ErrorAlert title={texts("entities.unit.actions.add.error")} description={errorTexts(errorCode)} />}

        {/* Fields --------------------------------------------------------- */}
        <UnitFormFields defaultValues={formValues} fieldErrors={fieldErrors} />

        {/* Buttons ---------------------------------------------------------- */}
        <ResponsiveOverlayFormFooter cancelLabel={texts("actions.cancel")}>
          {/* Botão de enviar */}
          <SubmitButton loadingLabel={texts("entities.unit.actions.add.loading")}>
            <HugeiconsIcon icon={ICONS.actions.create} />
            <span>{texts("actions.create")}</span>
          </SubmitButton>
        </ResponsiveOverlayFormFooter>
      </FieldGroup>
    </form>
  );
}
