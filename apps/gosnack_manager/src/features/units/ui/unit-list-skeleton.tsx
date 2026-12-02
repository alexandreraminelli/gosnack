import { Card, CardContent, CardFooter, CardHeader } from "@/ui/primitives/card";
import { Skeleton } from "@/ui/primitives/skeleton";

/**
 * Skeleton da lista de unidades {@link UnitList}.
 */
export function UnitListSkeleton() {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
      {Array.from({ length: 4 }, (_, i) => i + 1).map((index) => (
        <li key={index} className="flex">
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
        </li>
      ))}
    </ul>
  );
}
