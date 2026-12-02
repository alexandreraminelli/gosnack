import { SchoolUnit } from "@/domains/units";
import { UnitCard } from "./unit-card";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { IMAGES } from "@/core/constants/images";
import { useTranslations } from "next-intl";
import { PaginationNav } from "@/ui/shared/navigation/pagination-nav";
import { ROUTES } from "@/core/constants/navigation/routes";

/* Helpers ------------------------------------------------------------------ */
/**
 * URL de uma página da lista de unidades, preservando a busca.
 *
 * @param page Número da página.
 * @param search Termo de busca.
 */
function unitsPageHref(page: number, search?: string): string {
  const params = new URLSearchParams();
  if (search) params.set("q", search); // Preservar busca
  if (page > 1) params.set("page", String(page)); // Não precisa colocar page=1 na URL
  const query = params.toString(); // Montar query string
  // Retornar URL completa, ou rota base se não houver query string
  return query ? `${ROUTES.units.list}?${query}` : ROUTES.units.list;
}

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
    <section className="py-5 space-y-4">
      <h3 className="sr-only">{texts("label")}</h3>

      {/* Lista de Unidades */}
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4">
        {units.map((unit) => (
          <li key={unit.id} className="flex">
            <UnitCard key={unit.id} unit={unit} className="w-full" />
          </li>
        ))}
      </ul>

      {/* Paginação */}
      <footer>
        <PaginationNav page={page} totalPages={Math.ceil(total / pageSize)} buildPageHref={(p) => unitsPageHref(p, search)} />
      </footer>
    </section>
  );
}
