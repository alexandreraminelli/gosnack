/* Props -------------------------------------------------------------------- */

import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";
import { ClassValue, cn } from "cn";

/**
 * Props de {@link SquareIconBadge}.
 */
interface Props {
  icon: IconSvgElement;
  className?: ClassValue;
}

/* Component ---------------------------------------------------------------- */
/**
 * Badge de ícone quadrado com um fundo de cor sólida.
 */
export function SquareIconBadge({ icon, className }: Props) {
  return (
    <div className={cn("bg-accent rounded-md p-2", className)}>
      <HugeiconsIcon icon={icon} className="size-9" />
    </div>
  );
}
