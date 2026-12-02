import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { SchoolUnit } from "@/domains/units";
import { Button } from "@/ui/primitives/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/ui/primitives/card";
import { HugeiconsIcon } from "@hugeicons/react";
import { ClassNameValue, cn } from "cn";
import { useTranslations } from "next-intl";
import Link from "next/link";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link UnitCard}.
 */
interface UnitCardProps {
  unit: SchoolUnit;
  className?: ClassNameValue;
}

/* Component ---------------------------------------------------------------- */
/**
 * Card de unidade escolar.
 */
export function UnitCard({ unit, className }: UnitCardProps) {
  const texts = useTranslations("core.entities.unit");

  return (
    <Card className={cn("justify-between", className)}>
      {/* TODO(Unit): Adicionar imagem */}

      {/* Header */}
      <CardHeader>
        <CardTitle>{unit.name}</CardTitle>
        <CardDescription>{unit.address}</CardDescription>
      </CardHeader>

      <CardContent>{/* TODO: Badges de estado */}</CardContent>

      <CardFooter>
        <Button nativeButton={false} render={<Link href={ROUTES.units.details(unit.id)} />} variant="secondary" className="w-full">
          <HugeiconsIcon icon={ICONS.actions.moreDetails} />
          <span>{texts("actions.view.label")}</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
