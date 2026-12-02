import { SchoolUnit } from "@/domains/units";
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
  return (
    <section>
      {/* Lista de Unidades */}
      {units.map((unit) => (
        <UnitCard key={unit.id} unit={unit} />
      ))}
    </section>
  );
}
