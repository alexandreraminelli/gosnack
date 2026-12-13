import { type Cafeteria } from "@/domains/cafeterias";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link CafeteriaList}.
 */
interface CafeteriaListProps {
  cafeterias: Cafeteria[];
  total: number;
}

/* Component ---------------------------------------------------------------- */
/**
 * Lista de lanchonetes.
 */
export function CafeteriaList({ cafeterias, total }: CafeteriaListProps) {
  return (
    <section>
      <p>Total: {total}</p>

      {/* Lista de Lanchonetes */}
      <ul>
        {cafeterias.map((cafeteria) => (
          <li key={cafeteria.id}>
            <p>{cafeteria.name}</p>
            <p>{cafeteria.school_unit_id}</p>
            <p>{cafeteria.location}</p>
            <p>{cafeteria.id}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
