import { Card, CardAction, CardContent, CardHeader } from "@/ui/primitives/card";
import { Skeleton } from "@/ui/primitives/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/primitives/tooltip";
import { AutoGrid, AutoGridItem } from "@/ui/shared/layout/grid/auto-grid";
import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { type IconSvgObject } from "@hugeicons/core-free-icons/types";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Suspense } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link OverviewCard}.
 */
export interface OverviewCardProps {
  /** Nome do atributo. */
  label: string;
  /** Valor do atributo. */
  value: string | number | Promise<string | number>;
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
            <HugeiconsIcon icon={icon} className="text-muted-foreground" />
          </CardAction>
        )}
      </CardHeader>

      <CardContent>
        <Suspense fallback={<Skeleton className="h-9 w-20" aria-hidden="true" />}>
          <OverViewCardValue value={value} />
        </Suspense>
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
 * Valor do card, que pode ser uma `Promise` ou valor direto.
 * Se for uma `Promise`, exibe um {@link Skeleton} enquanto carrega o valor.
 */
async function OverViewCardValue({ value }: Pick<OverviewCardProps, "value">) {
  return <Text variant="large">{value}</Text>;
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
