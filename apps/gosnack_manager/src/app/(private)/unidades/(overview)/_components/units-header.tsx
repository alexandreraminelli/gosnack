import { ICONS } from "@/core/constants/icons";
import { CreateUnitButton } from "@/features/units";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { useTranslations } from "next-intl";

/**
 * Cabeçalho da página de unidades, com o botão de cadastro.
 */
export function UnitsHeader() {
  const texts = useTranslations("core.entities.unit");

  return (
    <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.unit}>
      {/* Botão de Adicionar Unidade */}
      <CreateUnitButton />
    </PageHeader>
  );
}
