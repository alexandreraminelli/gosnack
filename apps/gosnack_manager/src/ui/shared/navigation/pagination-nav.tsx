/* Props -------------------------------------------------------------------- */

import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/ui/primitives/pagination";
import { useTranslations } from "next-intl";

/**
 * Props do componente {@link PaginationNav}
 */
interface PaginationNavProps {
  /** Página atual. */
  page: number;
  /** Total de páginas. */
  totalPages: number;
  /** Montar a URL de uma página (preserva busca e outros filtros). */
  buildPageHref: (page: number) => string;
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente para navegação em listas paginadas.
 */
export function PaginationNav({ page, totalPages, buildPageHref }: PaginationNavProps) {
  const texts = useTranslations("core.pagination");

  // Se tiver menos de 1 página, não exibe nada
  if (totalPages <= 1) return null;

  // Se os botões de anterior/próximo estão habitados
  const previousDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <Pagination aria-label={texts("label")}>
      <PaginationContent>
        {/* Botão de Página Anterior */}
        <PaginationItem>
          <PaginationPrevious text={texts("previous")} href={previousDisabled ? undefined : buildPageHref(page - 1)} aria-disabled={previousDisabled} tabIndex={previousDisabled ? -1 : undefined} className={previousDisabled ? "pointer-events-none opacity-50" : undefined} />
        </PaginationItem>

        {/* Páginas numéricas */}

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <PaginationItem key={p}>
            <PaginationLink
              isActive={p === page} // Destacar página atual
              href={buildPageHref(p)}
            >
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}

        {/* Botão de Próxima Página */}
        <PaginationItem>
          <PaginationNext text={texts("next")} href={nextDisabled ? undefined : buildPageHref(page + 1)} aria-disabled={nextDisabled} tabIndex={nextDisabled ? -1 : undefined} className={nextDisabled ? "pointer-events-none opacity-50" : undefined} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
