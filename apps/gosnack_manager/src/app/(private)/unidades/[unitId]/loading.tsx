import { Skeleton } from "@/ui/primitives/skeleton";
import { AutoGrid } from "@/ui/shared/layout/grid/auto-grid";
import { TitleWithIconSkeleton } from "@/ui/typography/components/title-with-icon-skeleton";

/**
 * Loading da página de detalhes de uma unidade.
 */
export default function UnitDetailLoading() {
  return (
    <section className="space-y-6">
      <header>
        <TitleWithIconSkeleton />
      </header>

      <AutoGrid size="sm" aria-hidden>
        {Array.from({ length: 3 }, (_, i) => i + 1).map((index) => (
          <Skeleton key={index} className="h-60 w-full" />
        ))}
      </AutoGrid>
    </section>
  );
}
