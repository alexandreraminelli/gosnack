import { Skeleton } from "@/ui/primitives/skeleton";

/**
 * Fallback do breadcrumb enquanto o pathname não está disponível.
 */
export function HeaderBreadcrumbSkeleton() {
  return (
    <div className="flex items-center gap-2" aria-hidden>
      <Skeleton className="h-4 w-12" />
    </div>
  );
}
