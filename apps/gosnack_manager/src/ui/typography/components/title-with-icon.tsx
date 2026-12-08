import { SquareIconBadge } from "@/ui/shared/icons/square-icon-badge";
import { TitleWithSubtitle } from "@/ui/typography/components/title-with-subtitle";
import { Heading } from "@/ui/typography/heading";
import { IconSvgElement } from "@hugeicons/react";
import { ComponentProps } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link TitleWithIcon}.
 */
interface TitleWithIconProps {
  title: string;
  subtitle?: string;

  icon: IconSvgElement;

  /** Nível do título. */
  level: ComponentProps<typeof Heading>["level"];
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente de título com badge de ícone.
 */
export function TitleWithIcon({ title, subtitle, icon, level }: TitleWithIconProps) {
  return (
    <div className="flex flex-col xs:flex-row items-center gap-2">
      {/* Ícone */}
      {icon && <SquareIconBadge icon={icon} className="xs:self-start" />}

      <TitleWithSubtitle level={level} title={title} titleClassName="text-center xs:text-start" subtitle={subtitle} subtitleClassName="text-center xs:text-start" />
    </div>
  );
}
