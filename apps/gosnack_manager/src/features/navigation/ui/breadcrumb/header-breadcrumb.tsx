"use client";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/ui/primitives/breadcrumb";
import { Skeleton } from "@/ui/primitives/skeleton";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment } from "react/jsx-runtime";
import { buildBreadcrumbs } from "../../model/breadcrumb.config";
import { BreadcrumbCollapsedMenu } from "./breadcrumb-collapsed-menu";
import { useBreadcrumb } from "./breadcrumb-provider";

/**
 * Breadcrumb do cabeçalho das rotas privadas.
 */
export function HeaderBreadcrumb() {
  const pathname = usePathname();
  const { labels } = useBreadcrumb();

  // Lista de itens
  const crumbs = buildBreadcrumbs(pathname, labels);
  // Itens anteriores (exceto o último, que é a rota atual)
  const previousCrumbs = crumbs.slice(0, -1);

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* Telas pequenas: dropdown com os itens anteriores */}
        {previousCrumbs.length > 0 && (
          <>
            {/* Dropdown */}
            <BreadcrumbItem className="sm:hidden">
              <BreadcrumbCollapsedMenu crumbs={previousCrumbs} />
            </BreadcrumbItem>
            {/* Separador */}
            <BreadcrumbSeparator className="sm:hidden" />
          </>
        )}

        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          // Skeleton durante carregamento
          const content = crumb.label ?? <Skeleton className="h-4 w-24" />;

          return (
            <Fragment key={crumb.href}>
              {/* Itens anteriores: ocultos em telas pequenas (estão no dropdown) */}
              <BreadcrumbItem className={isLast ? "min-w-0" : "max-sm:hidden"}>
                {isLast ? (
                  // Último item: não é link
                  <BreadcrumbPage className="max-w-48 truncate">{content}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={crumb.href} />}>{content}</BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {/* Separador */}
              {!isLast && <BreadcrumbSeparator className="max-sm:hidden" />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
