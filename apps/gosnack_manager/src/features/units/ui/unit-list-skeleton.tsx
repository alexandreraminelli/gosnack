import { Card, CardContent, CardFooter, CardHeader } from "@/ui/primitives/card";
import { Skeleton } from "@/ui/primitives/skeleton";
import { AutoGrid, AutoGridItem } from "@/ui/shared/layout/grid/auto-grid";

/**
 * Skeleton da lista de unidades {@link UnitList}.
 */
export function UnitListSkeleton() {
  return (
    <AutoGrid aria-hidden>
      {Array.from({ length: 4 }, (_, i) => (
        <AutoGridItem as="div" key={i}>
          <Card className="w-full max-w-sm">
            <CardHeader>
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent />
            <CardFooter>
              <Skeleton className="h-8 w-full" />
            </CardFooter>
          </Card>
        </AutoGridItem>
      ))}
    </AutoGrid>
  );
}
