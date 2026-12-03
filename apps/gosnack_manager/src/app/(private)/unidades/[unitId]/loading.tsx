import { Skeleton } from "@/ui/primitives/skeleton";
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

      <div className="grid grid-cols-[repeat(auto-fill,minmax(var(--container-sm),1fr))] gap-4">
        {Array.from({ length: 3 }, (_, i) => i + 1).map((index) => (
          <Skeleton key={index} className="h-60 w-full" />
        ))}
      </div>
    </section>
  );
}
