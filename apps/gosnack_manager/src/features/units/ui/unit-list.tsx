import { SchoolUnit } from "@/domains/units";
import { UnitCard } from "./unit-card";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { IMAGES } from "@/core/constants/images";
import { useTranslations } from "next-intl";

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

  const isSearch = !!search;

  // Verificar se tem unidades
  if (units.length === 0) {
    if (isSearch) {
      // Mensagem Sem Resultados
      return <EmptyMessage title={texts("error.noResults.title")} description={[texts("error.noResults.description")]} image={IMAGES.illustrations.noSearch}></EmptyMessage>;
    }
    // Mensagem Sem Unidades
    return <EmptyMessage title={texts("error.empty.title")} description={[texts("error.empty.description")]} image={IMAGES.illustrations.schoolUnit}></EmptyMessage>;
  }
  return (
    <section className="py-5">
      <h3 className="sr-only">{texts("label")}</h3>

      <ul className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
        {/* Lista de Unidades */}
        {units.map((unit) => (
          <li key={unit.id} className="flex">
            <UnitCard key={unit.id} unit={unit} className="w-full" />
          </li>
        ))}
      </ul>
    </section>
  );
}
