"use client";

import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useFormAction } from "@/core/hooks/use-form-action";
import { useValidationMessage } from "@/core/hooks/use-validation-message";
import { CreateCafeteriaFormValues } from "@/domains/cafeterias";
import { FieldGroup } from "@/ui/primitives/field";
import { toast } from "@/ui/primitives/toast";
import { ErrorAlert } from "@/ui/shared/feedback/error-alert";
import { ComboBoxField } from "@/ui/shared/form/combobox-field";
import { SubmitButton } from "@/ui/shared/form/submit-button";
import { ResponsiveOverlayFormFooter, useResponsiveOverlay } from "@/ui/shared/overlay/responsive-overlay-form";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { createCafeteriaAction, CreateCafeteriaState } from "../../actions/create-cafeteria.action";
import { CafeteriaFormFields } from "./cafeteria-form-fields";

/* Component ---------------------------------------------------------------- */
/**
 * Formulário de cadastro de lanchonetes.
 */
export function CreateCafeteriaForm() {
  // Translations
  const texts = useTranslations("core");
  const errorTexts = useTranslations("core.entities.cafeteria.errors");
  const validation = useValidationMessage("core.entities.cafeteria.validation");

  const router = useRouter(); // NextJS Router
  const { close } = useResponsiveOverlay(); // Fechar overlay

  // TODO: Obter unidades
  // const { options: unitOptions, loading: loadingUnits } = useUnitOptions();

  /* Action ----------------------------------------------------------------- */
  const { action, fieldErrors, errorCode, values } = useFormAction<CreateCafeteriaState>(
    createCafeteriaAction, // Action
    { status: "idle" }, // Estado inicial
    {
      // Sucesso
      onSuccess: (state) => {
        // Feedback de sucesso
        toast.add({
          type: "success",
          title: texts("entities.cafeteria.actions.add.success"),
          actionProps: {
            children: texts("entities.cafeteria.actions.view.label"),
            onClick: () => router.push(ROUTES.cafeterias.details(state.cafeteriaId)),
          },
        });
        close(); // Fechar overlay
      },
      // Erro
      onError: () => {
        toast.add({
          type: "error",
          title: texts("entities.cafeteria.actions.add.error"),
        });
      },
    },
  );

  /*
   * Após erro, preservar os valores digitados
   * Após sucesso, limpar o form
   */
  const formValues: CreateCafeteriaFormValues = values ?? { name: "", location: "", school_unit_id: "" };

  /* Form Component --------------------------------------------------------- */
  return (
    <form action={action}>
      <FieldGroup>
        {/* Error ---------------------------------------------------------- */}
        {errorCode && <ErrorAlert title={texts("entities.cafeteria.actions.add.error")} description={errorTexts(errorCode)} />}

        {/* Fields --------------------------------------------------------- */}
        {/* TODO: Tornar componente reutilizável */}
        <ComboBoxField
          name="school_unit_id" //
          label={texts("entities.unit.fullSingular")}
          // loading={loadingUnits} // TODO: Obter unidades
          loadingPlaceholder={texts("entities.unit.actions.select.loading")}
          placeholder={texts("entities.unit.actions.select.placeholder")}
          empty={texts("entities.unit.actions.list.error.empty.title")}
          // options={unitOptions} // TODO: Obter unidades
          options={[
            { label: "Unidade 1", value: "unit-1" },
            { label: "Unidade 2", value: "unit-2" },
            { label: "Unidade 3", value: "unit-3" },
          ]}
          defaultValue={values?.school_unit_id}
          error={validation(fieldErrors?.school_unit_id)}
          required
        />

        <CafeteriaFormFields defaultValues={formValues} fieldErrors={fieldErrors} />

        {/* Buttons -------------------------------------------------------- */}
        <ResponsiveOverlayFormFooter cancelLabel={texts("actions.cancel")}>
          {/* Botão de Enviar */}
          <SubmitButton loadingLabel={texts("entities.cafeteria.actions.add.loading")}>
            <HugeiconsIcon icon={ICONS.actions.create} />
            <span>{texts("actions.create")}</span>
          </SubmitButton>
        </ResponsiveOverlayFormFooter>
      </FieldGroup>
    </form>
  );
}
