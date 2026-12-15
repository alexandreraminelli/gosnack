import { Card, CardAction, CardContent, CardHeader } from "@/ui/primitives/card";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/primitives/tooltip";
import { AutoGrid, AutoGridItem } from "@/ui/shared/layout/grid/auto-grid";
import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { type IconSvgObject } from "@hugeicons/core-free-icons/types";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link OverviewCard}.
 */
export interface OverviewCardProps {
  /** Nome do atributo. */
  label: string;
  /** Valor do atributo. */
  value: string | number;
  /** Ícone do atributo. */
  icon?: IconSvgObject;

  /** Se o card deve ser um link. */
  link?: {
    /** Texto do tooltip. */
    label: string;
    /** Destino ao clicar no card. */
    href: string;
  };
}

/* Component ---------------------------------------------------------------- */
/**
 * Card que exibe um resumo de informações, como quantidades de entidades e usuários, total arrecadado, etc.
 */
export function OverviewCard({ label, value, icon, link }: OverviewCardProps) {
  const cardContent = (
    <>
      <CardHeader>
        {/* Título */}
        <Heading level="h4" size="h5" className="font-normal">
          {label}
        </Heading>

        {/* Ícone */}
        {icon && (
          <CardAction>
            <HugeiconsIcon icon={icon} />
          </CardAction>
        )}
      </CardHeader>

      <CardContent>
        <Text variant="large">{value}</Text>
      </CardContent>
    </>
  );

  if (link) {
    return (
      <Tooltip>
        {/* Card */}
        <TooltipTrigger className="flex-1 " render={<Link href={link.href} />}>
          <Card className="transition-colors hover:bg-accent">{cardContent}</Card>
        </TooltipTrigger>
        {/* Hover Content */}
        <TooltipContent side="bottom">{link.label}</TooltipContent>
      </Tooltip>
    );
  } else {
    return <Card className="flex-1">{cardContent}</Card>;
  }
}

/**
 * Lista de cards de resumo.
 */
export function OverviewCardList({ items }: { items: OverviewCardProps[] }) {
  return (
    <AutoGrid as="ul" size="5xs">
      {items.map((item, index) => (
        <AutoGridItem key={index}>
          <OverviewCard {...item} />
        </AutoGridItem>
      ))}
    </AutoGrid>
  );
}
