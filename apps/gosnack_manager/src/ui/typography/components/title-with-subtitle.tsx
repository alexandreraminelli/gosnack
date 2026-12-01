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
  /** Tamanho do título. */
  size?: ComponentProps<typeof Heading>["size"];
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente de título com subtítulo.
 */
export function TitleWithSubtitle({ title, level, size, subtitle }: TitleWithSubtitleProps) {
  return (
    <hgroup className="space-y-0.5">
      <Heading level={level} size={size}>
        {title}
      </Heading>
      {subtitle && <Text variant="lead">{subtitle}</Text>}
    </hgroup>
  );
}
