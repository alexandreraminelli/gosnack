import { SchoolUnit } from "@/domains/units";
import { Card, CardDescription, CardTitle } from "@/ui/primitives/card";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link UnitCard}.
 */
interface UnitCardProps {
  unit: SchoolUnit;
}

/* Component ---------------------------------------------------------------- */
/**
 * Card de unidade escolar.
 */
export function UnitCard({ unit }: UnitCardProps) {
  return (
    <Card>
      <CardTitle>{unit.name}</CardTitle>
      <CardDescription>{unit.address}</CardDescription>

      <p>ID: {unit.id}</p>
      <p>Active: {unit.active}</p>
      <p>Marked For Deletion: {unit.marked_for_deletion}</p>
    </Card>
  );
}
