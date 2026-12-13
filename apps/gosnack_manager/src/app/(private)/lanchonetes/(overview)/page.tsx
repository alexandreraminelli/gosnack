import { CafeteriaContent } from "@/app/(private)/lanchonetes/(overview)/_components/cafeteria-content";
import { CafeteriasHeader } from "@/app/(private)/lanchonetes/(overview)/_components/cafeterias-header";
import { RawSearchParams } from "@/core/lib/search-params";
import { CafeteriaListSkeleton } from "@/features/cafeterias";
import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

/* Metadata ----------------------------------------------------------------- */
/**
 * Metadados da página de gerenciamento de lanchonetes.
 */
export async function generateMetadata(): Promise<Metadata> {
  const texts = await getTranslations("core.entities.cafeteria.management");

  return {
    title: texts("title"),
    description: texts("subtitle"),
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de gerenciamento de lanchonetes.
 */
export default function ManageCafeteriasPage({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <CafeteriasHeader />

      {/* Conteúdo */}
      <Suspense fallback={<CafeteriaListSkeleton />}>
        <CafeteriaContent searchParams={searchParams} />
      </Suspense>
    </section>
  );
}
