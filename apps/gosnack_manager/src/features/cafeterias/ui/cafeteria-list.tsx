import { IMAGES } from "@/core/constants/images";
import { ROUTES } from "@/core/constants/navigation/routes";
import type { Cafeteria, CafeteriaWithUnitName } from "@/domains/cafeterias";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { ListViewParams, PaginatedList } from "@/ui/shared/layout/paginated-list";
import { useTranslations } from "next-intl";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link CafeteriaList}.
 */
interface CafeteriaListProps extends ListViewParams {
  /** Lista de lanchonetes. */
  cafeterias: Cafeteria[] | CafeteriaWithUnitName[];
}

/* Component ---------------------------------------------------------------- */
/**
 * Lista de lanchonetes.
 */
export function CafeteriaList({ cafeterias, total, page, pageSize, search }: CafeteriaListProps) {
  const texts = useTranslations("core.entities.cafeteria.actions.list");

  // Diferenciar "busca sem resultado" de "sem lanchonetes cadastradas"
  const emptyKind = search ? "noResults" : "empty";
  const emptyImage = search ? IMAGES.illustrations.noSearch : IMAGES.illustrations.cafeteria;

  return (
    <PaginatedList
      label={texts("label")}
      isLabelSrOnly
      items={cafeterias}
      // Cards
      renderItem={(cafeteria) => (
        <div key={cafeteria.id}>
          <p>{cafeteria.name}</p>
          <p>{cafeteria.school_unit_id}</p>
          <p>{cafeteria.location}</p>
          <p>{cafeteria.id}</p>
        </div>
      )}
      // Paginação
      total={total}
      page={page}
      pageSize={pageSize}
      path={ROUTES.cafeterias.list}
      // Pesquisa
      query={{ q: search }}
      // Mensagem de lista vazia
      empty={<EmptyMessage title={texts(`error.${emptyKind}.title`)} description={[texts(`error.${emptyKind}.description`)]} image={emptyImage} />}
    />
  );
}
