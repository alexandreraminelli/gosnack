import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { SchoolUnit } from "@/domains/units";
import { Badge } from "@/ui/primitives/badge";
import { Button } from "@/ui/primitives/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/primitives/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/primitives/tooltip";
import { HugeiconsIcon } from "@hugeicons/react";
import { ClassNameValue, cn } from "cn";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { UnitImage } from "./unit-image";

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
    <Card className={cn("justify-between pt-0", className)}>
      {/* Imagem */}
      <UnitImage src={unit.image_url} alt={unit.name} className="rounded-none" />

      {/* Header */}
      <CardHeader>
        {/* Nome */}
        <CardTitle>{unit.name}</CardTitle>
        {/* Endereço */}
        <CardDescription>{unit.address}</CardDescription>

        {/* Botão de Abrir Detalhes */}
        <CardAction>
          <Tooltip>
            <TooltipTrigger render={<Button nativeButton={false} render={<Link href={ROUTES.units.details(unit.id)} aria-label={texts("actions.view.label")} />} variant="secondary" size="icon" />}>
              <HugeiconsIcon icon={ICONS.actions.moreDetails} />
            </TooltipTrigger>
            <TooltipContent>{texts("actions.view.label")}</TooltipContent>
          </Tooltip>
        </CardAction>
      </CardHeader>

      <CardContent>
        {/* TODO: Badges de estado */}
        {!unit.active && <Badge variant="destructive">{texts("state.disabled")}</Badge>}
      </CardContent>
    </Card>
  );
}
