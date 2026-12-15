import { Card, CardAction, CardContent, CardHeader } from "@/ui/primitives/card";
import { AutoGrid, AutoGridItem } from "@/ui/shared/layout/grid/auto-grid";
import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { type IconSvgObject } from "@hugeicons/core-free-icons/types";
import { HugeiconsIcon } from "@hugeicons/react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link OverviewCard}.
 */
export interface OverviewCardProps {
  /** Nome do atributo. */
  label: string;
  /** Valor do atributo. */
  value: string | number;
  /** Ícone do atributo (opcional). */
  icon?: IconSvgObject;
}

/* Component ---------------------------------------------------------------- */
/**
 * Card que exibe um resumo de informações, como quantidades de entidades e usuários, total arrecadado, etc.
 */
export function OverviewCard({ label, value, icon }: OverviewCardProps) {
  return (
    <Card className="flex-1">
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
    </Card>
  );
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
