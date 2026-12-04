"use client";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/ui/primitives/breadcrumb";
import { Skeleton } from "@/ui/primitives/skeleton";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react/jsx-runtime";
import { buildBreadcrumbs } from "../../model/breadcrumb.config";
import { useBreadcrumb } from "./breadcrumb-provider";

/**
 * Breadcrumb do cabeçalho das rotas privadas.
 */
export function HeaderBreadcrumb() {
  const pathname = usePathname();
  const { labels } = useBreadcrumb();

  const crumbs = buildBreadcrumbs(pathname, labels);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;

          // Skeleton durante carregamento
          const content = crumb.label ?? <Skeleton className="h-4 w-24" />;

          return (
            <Fragment key={crumb.href}>
              <BreadcrumbItem>
                {isLast ? (
                  // Último item: não é link
                  <BreadcrumbPage className="max-w-48 truncate">{content}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={crumb.href} />}>{content}</BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {/* Separador */}
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
