"use client";

import { ResponsiveOverlayForm } from "@/ui/shared/responsive/responsive-overlay-form";
import { useTranslations } from "next-intl";
import { CreateUnitForm } from "./forms/create-unit-form";

/**
 * Botão que abre form de criar unidade.
 */
export function CreateUnitButton() {
  const texts = useTranslations("core.entities.unit.actions.add");

  return (
    <ResponsiveOverlayForm trigger={{ label: texts("label") }} title={texts("labelFull")} description={texts("subtitle")}>
      {({ close }) => <CreateUnitForm onSuccess={close} />}
    </ResponsiveOverlayForm>
  );
}
