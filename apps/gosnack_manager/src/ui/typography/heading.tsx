import { cva, VariantProps } from "class-variance-authority";
import { cn } from "cn";

/* Variants ----------------------------------------------------------------- */
/**
 * Variações de títulos.
 */
const headingVariants = cva(
  // Base
  "scroll-m-20 font-semibold tracking-tight text-balance text-foreground",
  // Variações:
  {
    variants: {
      size: {
        h1: "text-4xl font-bold lg:text-4xl",
        h2: "text-3xl",
        h3: "text-2xl",
        h4: "text-xl",
        h5: "text-lg",
        h6: "text-base uppercase text-muted-foreground",
      },
    },
  },
);

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link Heading}.
 */
type HeadingProps = React.ComponentProps<"h1"> &
  VariantProps<typeof headingVariants> & {
    /** Nível semântico da tag (`h1`-`h6`). */
    level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  };

/* Component ---------------------------------------------------------------- */

/**
 * Título padronizado.
 */
export function Heading({ level, size, className, ...props }: HeadingProps) {
  // Mapear tag
  const Tag = level;

  return <Tag className={cn(headingVariants({ size: size ?? level }), className)} {...props} />;
}
