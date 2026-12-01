import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { ComponentProps } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link TitleWithSubtitle}.
 */
interface TitleWithSubtitleProps {
  title: string;
  subtitle?: string;

  /** Nível do título. */
  level: ComponentProps<typeof Heading>["level"];
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente de título com subtítulo.
 */
export function TitleWithSubtitle({ title, level, subtitle }: TitleWithSubtitleProps) {
  return (
    <hgroup className="space-y-0.5">
      <Heading level={level}>{title}</Heading>
      {subtitle && <Text variant="lead">{subtitle}</Text>}
    </hgroup>
  );
}
