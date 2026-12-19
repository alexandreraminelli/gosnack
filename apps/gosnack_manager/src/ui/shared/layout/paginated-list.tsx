import { buildListHref } from "@/core/lib/search-params";
import { AutoGrid, AutoGridItem } from "@/ui/shared/layout/grid/auto-grid";
import { PaginationNav } from "@/ui/shared/navigation/pagination-nav";
import { cn } from "cn";

/* Props -------------------------------------------------------------------- */

/**
 * Parâmetros compartilháveis de visualização de lista.
 */
export interface ListViewParams {
  /** Quantidade total de itens. */
  total: number;

  /** Página atual na paginação. */
  page: number;
  /** Quantidade de itens por página. */
  pageSize: number;

  /** Termo de pesquisa. */
  search?: string;
}

/**
 * Props do componente {@link PaginatedList}.
 *
 * @template T Tipo dos itens da lista. Deve ter a propriedade `id` do tipo string.
 */
interface PaginatedListProps<T extends { id: string }> extends Omit<ListViewParams, "search"> {
  /** Título da lista. */
  label: string;
  /** Se o título deve ser visível apenas para leitores e tela e semântica. */
  isLabelSrOnly?: boolean;

  /** Itens da lista. */
  items: readonly T[];

  /** Como renderizar cada item (ex: card). */
  renderItem: (item: T) => React.ReactNode;

  /** Rota da listagem, usada para montar os links de paginação. */
  path: string;

  /** Filtros a preservar na URL. Exemplo: `{q: search, unidade: unitId}`. */
  query?: Record<string, string | undefined>;

  /** Componente exibido no lugar da lista quando não há itens. */
  empty: React.ReactNode;
}

/* Component ---------------------------------------------------------------- */
/**
 * Lista paginada em grid.
 *
 * Exibe os itens em um grid responsivo, com navegação de paginação.
 */
export function PaginatedList<T extends { id: string }>({ label, isLabelSrOnly = false, items, renderItem, total, page, pageSize, path, query = {}, empty }: PaginatedListProps<T>) {
  // Se não houver itens
  if (items.length === 0) return empty;

  // Exibir lista
  return (
    <section className="py-5 space-y-4">
      {/* Título para SEO e leitores de tela */}
      <header>
        <h3 className={cn(isLabelSrOnly && "sr-only")}>{label}</h3>
      </header>

      {/* Lista de itens */}
      <AutoGrid as="ul">
        {items.map((item) => (
          <AutoGridItem key={item.id}>{renderItem(item)}</AutoGridItem>
        ))}
      </AutoGrid>

      {/* Controlador de paginação */}
      <footer>
        <PaginationNav page={page} totalPages={Math.ceil(total / pageSize)} buildPageHref={(p) => buildListHref(path, query, p)} />
      </footer>
    </section>
  );
}
