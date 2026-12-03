import { Skeleton } from "@/ui/primitives/skeleton";

/**
 * Skeleton do componente {@link TitleWithIcon}.
 */
export function TitleWithIconSkeleton() {
  return (
    <div className="flex flex-col xs:flex-row items-center gap-2">
      {/* Ícone */}
      <Skeleton className="size-11" />
      {/* Texto */}
      <Skeleton className="h-7 w-full" />
    </div>
  );
}
