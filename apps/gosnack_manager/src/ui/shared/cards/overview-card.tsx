import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui/primitives/card";
import { IconSvgObject } from "@hugeicons/core-free-icons/types";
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
    <Card>
      <CardHeader>
        {/* Título */}
        <CardTitle>{label}</CardTitle>
        {/* Ícone */}
        {icon && (
          <CardAction>
            <HugeiconsIcon icon={icon} />
          </CardAction>
        )}
      </CardHeader>

      <CardContent>
        <CardDescription>{value}</CardDescription>
      </CardContent>
    </Card>
  );
}

/**
 * Lista de cards de resumo.
 */
export function OverviewCardList({ items }: { items: OverviewCardProps[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(var(--container-3xs),1fr))] gap-4">
      {items.map((item, index) => (
        <OverviewCard key={index} {...item} />
      ))}
    </div>
  );
}
