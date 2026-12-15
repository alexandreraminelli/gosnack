import { cva, VariantProps } from "class-variance-authority";
import { cn } from "cn";

/* Variants ----------------------------------------------------------------- */
/**
 * Variações de textos.
 */
const textVariants = cva("", {
  variants: {
    variant: {
      /** Texto de corpo. */
      body: "text-base text-foreground",
      /** Subtítulos. */
      lead: "text-base text-muted-foreground md:text-lg",
      /** Texto de apoio, descrições. */
      muted: "text-sm text-muted-foreground",
      /** Legendas, hints. */
      small: "text-xs text-muted-foreground",
      /** Texto grande de destaque. */
      large: "text-3xl font-semibold text-foreground md:text-xl",
    },
  },
  defaultVariants: { variant: "body" },
});

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link Text}.
 */
type TextProps = React.ComponentProps<"p"> & VariantProps<typeof textVariants>;

/* Component ---------------------------------------------------------------- */
/**
 * Texto padronizado.
 */
export function Text({ variant, className, ...props }: TextProps) {
  return <p className={cn(textVariants({ variant }), className)} {...props} />;
}
