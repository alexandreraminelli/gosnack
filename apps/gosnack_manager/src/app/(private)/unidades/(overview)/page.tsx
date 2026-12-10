import { UnitsContent } from "@/app/(private)/unidades/(overview)/_components/units-content";
import { UnitsHeader } from "@/app/(private)/unidades/(overview)/_components/units-header";
import { RawSearchParams } from "@/core/lib/search-params";
import { UnitListSkeleton } from "@/features/units";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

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
export default async function ManageUnitsPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <UnitsHeader />

      {/* Lista de Unidades */}
      <Suspense fallback={<UnitListSkeleton />}>
        <UnitsContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
