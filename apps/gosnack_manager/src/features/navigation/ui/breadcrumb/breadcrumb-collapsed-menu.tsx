import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/ui/primitives/dropdown-menu";
import { type Crumb } from "../../model/breadcrumb.config";
import { BreadcrumbEllipsis } from "@/ui/primitives/breadcrumb";
import Link from "next/link";

/**
 * Itens anteriores do breadcrumb agrupados em dropdown para telas pequenas.
 */
export function BreadcrumbCollapsedMenu({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <DropdownMenu>
      {/* Trigger ---------------------------------------------------------- */}
      <DropdownMenuTrigger>
        <DropdownMenuTrigger className="flex items-center rounded-sm" aria-label="Mostrar caminho completo">
          <BreadcrumbEllipsis />
        </DropdownMenuTrigger>
      </DropdownMenuTrigger>

      {/* Content ---------------------------------------------------------- */}
      <DropdownMenuContent align="start">
        {crumbs.map((crumb) => (
          <DropdownMenuItem key={crumb.label} render={<Link href={crumb.href} />}>
            {crumb.label ?? "..."}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
