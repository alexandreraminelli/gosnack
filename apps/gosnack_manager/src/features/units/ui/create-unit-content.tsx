"use client";

import { ResponsiveDialogDrawer } from "@/ui/shared/responsive/responsive-dialog-drawer";
import { useTranslations } from "next-intl";
import { CreateUnitForm } from "./forms/create-unit-form";

/**
 * Botão que abre form de criar unidade.
 */
export function CreateUnitButton() {
  const texts = useTranslations("core.entities.unit.actions.add");

  return (
    <ResponsiveDialogDrawer trigger={{ label: texts("label") }} title={texts("labelFull")} description={texts("subtitle")}>
      {({ close }) => <CreateUnitForm onSuccess={close} />}
    </ResponsiveDialogDrawer>
  );
}
