import { ICONS } from "@/core/constants/icons";
import { CreateUnitButton, getUnits, UnitList, UnitListSkeleton } from "@/features/units";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { connection } from "next/server";
import { Suspense } from "react";

/* Constants ---------------------------------------------------------------- */
/**
 * Número de unidades escolares exibidas por página.
 */
const PAGE_SIZE = 10;

/* Props -------------------------------------------------------------------- */
/**
 * Props da página de gerenciamento de unidades escolares.
 */
type UnitsPageProps = { searchParams: Promise<{ q?: string; page?: string }> };

/* Metadata ----------------------------------------------------------------- */
/**
 * Metadados da página de gerenciamento de unidades escolares.
 */
export async function generateMetadata(): Promise<Metadata> {
  const texts = await getTranslations("core.entities.unit.management");

  return {
    title: texts("title"),
    description: texts("subtitle"),
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de gerenciamento de unidades escolares.
 */
export default async function ManageUnitsPage(props: UnitsPageProps) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <ManageUnitsHeader />

      {/* Lista de Unidades */}
      <Suspense fallback={<UnitListSkeleton />}>
        <UnitsContent searchParams={props.searchParams} />
      </Suspense>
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
      <CreateUnitButton />
    </PageHeader>
  );
}

/**
 * Conteúdo da página de unidades.
 */
async function UnitsContent({ searchParams }: UnitsPageProps) {
  await connection(); // Garantir conexão com o banco de dados

  // Parâmetros pra busca de unidades
  const { q, page } = await searchParams;
  const currentPage = Math.max(
    // proteger contra algarismos não numéricos ou negativos
    1,
    Number(page) || 1,
  );

  // Buscar unidades no banco de dados
  const { units, total } = await getUnits({ search: q, page: currentPage, pageSize: PAGE_SIZE });

  return <UnitList units={units} total={total} page={currentPage} pageSize={PAGE_SIZE} search={q} />;
}
