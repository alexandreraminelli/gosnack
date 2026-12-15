import { ICONS } from "@/core/constants/icons";
import { CreateCafeteriaForm } from "@/features/cafeterias";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { ResponsiveOverlayForm } from "@/ui/shared/overlay/responsive-overlay-form";
import { useTranslations } from "next-intl";

/**
 * Cabeçalho da página de gerenciamento de lanchonetes.
 */
export function CafeteriasHeader() {
  const texts = useTranslations("core.entities.cafeteria");

  return (
    <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.cafeteria}>
      {/* Botão de Adicionar Lanchonete */}
      <ResponsiveOverlayForm
        trigger={{ label: texts("actions.add.label") }}
        // Header
        title={texts("actions.add.label")}
      >
        <CreateCafeteriaForm />
      </ResponsiveOverlayForm>
    </PageHeader>
  );
}
