import { IMAGES } from "@/core/constants/images";
import { ROUTES } from "@/core/constants/navigation/routes";
import { SchoolUnit } from "@/domains/units";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { PaginatedList } from "@/ui/shared/layout/paginated-list";
import { useTranslations } from "next-intl";
import { UnitCard } from "./unit-card";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link UnitList}.
 */
interface UnitListProps {
  units: SchoolUnit[];
  total: number;
  page: number;
  pageSize: number;
  search?: string;
}

/* Component ---------------------------------------------------------------- */
/**
 * Lista de unidades escolares.
 */
export function UnitList({ units, total, page, pageSize, search }: UnitListProps) {
  const texts = useTranslations("core.entities.unit.actions.list");

  // Diferenciar "busca sem resultado" de "sem unidades cadastradas"
  const emptyKind = search ? "noResults" : "empty";
  const emptyImage = search ? IMAGES.illustrations.noSearch : IMAGES.illustrations.schoolUnit;

  return (
    <PaginatedList
      label={texts("label")}
      isLabelSrOnly
      items={units}
      // Cards
      renderItem={(unit) => <UnitCard unit={unit} className="w-full" />}
      // Paginação
      total={total}
      page={page}
      pageSize={pageSize}
      path={ROUTES.units.list}
      // Pesquisa
      query={{ q: search }}
      // Mensagem de lista vazia
      empty={<EmptyMessage title={texts(`error.${emptyKind}.title`)} description={[texts(`error.${emptyKind}.description`)]} image={emptyImage} />}
    />
  );
}
