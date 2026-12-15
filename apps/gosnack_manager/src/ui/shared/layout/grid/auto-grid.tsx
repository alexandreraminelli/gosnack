import { cva, VariantProps } from "class-variance-authority";
import { cn } from "cn";

/* Variants ----------------------------------------------------------------- */
/**
 * Variações do componente {@link AutoGrid}.
 */
const autoGridVariants = cva(
  // Base
  "grid grid-cols-[repeat(auto-fill,minmax(min(100%,var(--grid-min)),1fr))] gap-4",
  // Variações:
  {
    variants: {
      /** Largura mínima de cada item. */
      size: {
        "7xs": "[--grid-min:var(--container-7xs)]", // 8rem
        "6xs": "[--grid-min:var(--container-6xs)]", // 10rem
        "5xs": "[--grid-min:var(--container-5xs)]", // 12rem
        "4xs": "[--grid-min:var(--container-4xs)]", // 14rem
        "3xs": "[--grid-min:var(--container-3xs)]", // 16rem
        "2xs": "[--grid-min:var(--container-2xs)]", // 18rem
        xs: "[--grid-min:var(--container-xs)]", // 20rem
        sm: "[--grid-min:var(--container-sm)]", // 24rem
        md: "[--grid-min:var(--container-md)]", // 28rem
      },
      /**
       * Alinhamento.
       * - `stretch`: itens ocupam a altura da linha.
       * - `start`: cada item tem a altura do próprio conteúdo.
       */
      align: {
        stretch: "",
        start: "items-start",
      },
    },
    defaultVariants: {
      size: "3xs",
      align: "stretch",
    },
  },
);

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link AutoGrid}.
 */
type AutoGridProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof autoGridVariants> & {
    /**
     * Tag do container.
     * Se for uma lista (`ul` ou `ol`), os filhos serão `li`.
     */
    as?: "div" | "ul" | "ol" | "section";
  };

/* Grid --------------------------------------------------------------------- */
/**
 * Layout de grid com colunas que se ajustam à largura disponível.
 */
export function AutoGrid({ as: Tag = "div", size, align, className, ...props }: AutoGridProps) {
  return <Tag className={cn(autoGridVariants({ size, align, className }))} {...props} />;
}

/* Item --------------------------------------------------------------------- */
/**
 * Props do componente {@link AutoGridItem}.
 */
type AutoGridItemProps = React.HTMLAttributes<HTMLElement> & {
  /** `li` quando o pai é `ul`/`ol`. `div` nos demais casos. */
  as?: "li" | "div";
};

/**
 * Célula do {@link AutoGrid}.
 */
export function AutoGridItem({ as: Tag = "li", className, ...props }: AutoGridItemProps) {
  return <Tag className={cn("flex", className)} {...props} />;
}
