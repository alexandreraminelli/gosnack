import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import type { Cafeteria, CafeteriaWithUnitName } from "@/domains/cafeterias";
import { Button } from "@/ui/primitives/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/ui/primitives/card";
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/ui/primitives/item";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/primitives/tooltip";
import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import { ClassNameValue, cn } from "cn";
import { useTranslations } from "next-intl";
import Link from "next/link";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link CafeteriaCard}.
 */
interface CafeteriaCardProps {
  cafeteria: Cafeteria | CafeteriaWithUnitName;
  className?: ClassNameValue;
}

/* Component ---------------------------------------------------------------- */
/**
 * Card de lanchonete.
 */
export function CafeteriaCard({ cafeteria, className }: CafeteriaCardProps) {
  const cafeteriaTexts = useTranslations("core.entities.cafeteria");
  const entitiesTexts = useTranslations("core.entities");

  return (
    <Card className={cn("", className)}>
      <CardHeader>
        {/* Nome */}
        <CardTitle>{cafeteria.name}</CardTitle>

        {/* Botão de Abrir Detalhes */}
        <CardAction>
          <Tooltip>
            <TooltipTrigger render={<Button nativeButton={false} render={<Link href={ROUTES.cafeterias.details(cafeteria.id)} aria-label={cafeteriaTexts("actions.view.label")} />} variant="secondary" size="icon" />}>
              <HugeiconsIcon icon={ICONS.actions.moreDetails} />
            </TooltipTrigger>
            <TooltipContent>{cafeteriaTexts("actions.view.label")}</TooltipContent>
          </Tooltip>
        </CardAction>
      </CardHeader>

      <CardContent>
        {/* Atributos */}
        <ItemGroup>
          {/* Nome da unidade */}
          {"unit" in cafeteria && <AttributeTile label={entitiesTexts("unit.singular")} value={cafeteria.unit.name} icon={ICONS.entities.unit} />}

          {/* Localização */}
          <AttributeTile label={cafeteriaTexts("fields.location.label")} value={cafeteria.location ?? ""} icon={ICONS.attributes.location} />

          {/* TODO: Quantidade de produtos */}
        </ItemGroup>
      </CardContent>
    </Card>
  );
}

/**
 * Tile de atributo.
 */
function AttributeTile({ label, value, icon }: { label: string; value: string; icon: IconSvgElement }) {
  return (
    <Item className="p-0">
      <ItemMedia variant="icon">
        <HugeiconsIcon icon={icon} />
      </ItemMedia>
      <ItemContent>
        <ItemTitle className="sr-only">{label}</ItemTitle>
        <ItemDescription>{value}</ItemDescription>
      </ItemContent>
    </Item>
  );
}
