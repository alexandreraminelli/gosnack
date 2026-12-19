import { ICONS } from "@/core/constants/icons";
import { Button } from "@/ui/primitives/button";
import { Pagination, PaginationContent, PaginationItem } from "@/ui/primitives/pagination";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";

/* Props -------------------------------------------------------------------- */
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
          {previousDisabled ? (
            <Button disabled variant="ghost" size="default" className="ps-2!" aria-label={texts("previous")}>
              <HugeiconsIcon icon={ICONS.arrow.left} data-icon="inline-start" />
              <span className="hidden sm:block">{texts("previous")}</span>
            </Button>
          ) : (
            <Button variant="ghost" size="default" className="ps-2!" nativeButton={false} render={<Link href={buildPageHref(page - 1)} aria-label={texts("previous")} />}>
              <HugeiconsIcon icon={ICONS.arrow.left} data-icon="inline-start" />
              <span className="hidden sm:block">{texts("previous")}</span>
            </Button>
          )}
        </PaginationItem>

        {/* Páginas numéricas */}

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <PaginationItem key={p}>
            <Button variant={p === page ? "outline" : "ghost"} size="icon" nativeButton={false} render={<Link href={buildPageHref(p)} aria-current={p === page ? "page" : undefined} />}>
              {p}
            </Button>
          </PaginationItem>
        ))}

        {/* Botão de Próxima Página */}
        <PaginationItem>
          {nextDisabled ? (
            <Button disabled variant="ghost" size="default" className="pe-2!" aria-label={texts("next")}>
              <span className="hidden sm:block">{texts("next")}</span>
              <HugeiconsIcon icon={ICONS.arrow.right} data-icon="inline-start" />
            </Button>
          ) : (
            <Button variant="ghost" size="default" className="pe-2!" nativeButton={false} render={<Link href={buildPageHref(page + 1)} aria-label={texts("next")} />}>
              <span className="hidden sm:block">{texts("next")}</span>
              <HugeiconsIcon icon={ICONS.arrow.right} data-icon="inline-start" />
            </Button>
          )}
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
