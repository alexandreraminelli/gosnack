import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { getUnits, UnitList } from "@/features/units";
import { Button } from "@/ui/primitives/button";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";

/**
 * Número de unidades escolares exibidas por página.
 */
const PAGE_SIZE = 10;

/**
 * Props da página de gerenciamento de unidades escolares.
 */
type UnitsPageProps = { searchParams: Promise<{ q?: string; page?: string }> };

/**
 * Página de gerenciamento de unidades escolares.
 */
export default async function ManageUnitsPage({ searchParams }: UnitsPageProps) {
  // Parâmetros pra busca de unidades
  const { q, page } = await searchParams;
  const currentPage = Math.max(
    // proteger contra algarismos não numéricos ou negativos
    1,
    Number(page) || 1,
  );

  // Buscar unidades no banco de dados
  const { units, total } = await getUnits({ search: q, page: currentPage, pageSize: PAGE_SIZE });

  return (
    <section className="space-y-4">
      {/* Header */}
      <ManageUnitsHeader />

      {/* List */}
      {/* TODO: Lista de Unidades */}
      <UnitList units={units} total={total} page={currentPage} pageSize={PAGE_SIZE} search={q} />
    </section>
  );
}

/**
 * Cabeçalho da página de gerenciamento de unidades escolares.
 */
function ManageUnitsHeader() {
  const texts = useTranslations("core.entities.unit");

  return (
    <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.unit}>
      {/* Botão de Adicionar Unidade */}
      <Button nativeButton={false} render={<Link href={ROUTES.units.add} />}>
        <HugeiconsIcon icon={ICONS.actions.create} />
        <span>{texts("actions.add.label")}</span>
      </Button>
    </PageHeader>
  );
}
