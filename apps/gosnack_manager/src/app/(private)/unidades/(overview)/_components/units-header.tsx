import { ICONS } from "@/core/constants/icons";
import { CreateUnitForm } from "@/features/units";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { ResponsiveOverlayForm } from "@/ui/shared/overlay/responsive-overlay-form";
import { useTranslations } from "next-intl";

/**
 * Cabeçalho da página de unidades, com o botão de cadastro.
 */
export function UnitsHeader() {
  const texts = useTranslations("core.entities.unit");

  return (
    <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.unit}>
      {/* Botão de Adicionar Unidade */}
      <ResponsiveOverlayForm trigger={{ label: texts("actions.add.label") }} title={texts("actions.add.labelFull")} description={texts("actions.add.subtitle")}>
        <CreateUnitForm />
      </ResponsiveOverlayForm>
    </PageHeader>
  );
}
