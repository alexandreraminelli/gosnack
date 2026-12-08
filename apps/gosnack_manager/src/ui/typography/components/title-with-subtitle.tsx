import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { ClassValue, cn } from "cn";
import { ComponentProps } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link TitleWithSubtitle}.
 */
interface TitleWithSubtitleProps {
  title: string;
  titleClassName?: ClassValue;

  subtitle?: string;
  subtitleClassName?: ClassValue;

  /** Nível do título. */
  level: ComponentProps<typeof Heading>["level"];
  /** Tamanho do título. */
  size?: ComponentProps<typeof Heading>["size"];
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente de título com subtítulo.
 */
export function TitleWithSubtitle({ title, level, size, subtitle, titleClassName, subtitleClassName }: TitleWithSubtitleProps) {
  return (
    <hgroup className="space-y-0.5">
      <Heading level={level} size={size} className={cn(titleClassName)}>
        {title}
      </Heading>
      {subtitle && (
        <Text variant="lead" className={cn(subtitleClassName)}>
          {subtitle}
        </Text>
      )}
    </hgroup>
  );
}
