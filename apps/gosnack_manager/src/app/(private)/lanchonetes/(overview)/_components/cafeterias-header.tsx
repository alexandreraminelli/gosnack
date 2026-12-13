import { ICONS } from "@/core/constants/icons";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { useTranslations } from "next-intl";

/**
 * Cabeçalho da página de gerenciamento de lanchonetes.
 */
export function CafeteriasHeader() {
  const texts = useTranslations("core.entities.cafeteria");

  return (
    <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.cafeteria}>
      {/* Botão de Adicionar Lanchonete */}
    </PageHeader>
  );
}
