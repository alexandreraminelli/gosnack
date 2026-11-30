import { HugeiconsIcon, IconSvgElement } from "@hugeicons/react";

/**
 * Props de {@link PageHeader}.
 */
interface Props {
  /** Título do cabeçalho. */
  title: string;
  /** Subtítulo do cabeçalho. */
  subtitle?: string;

  /** Ícone no início do título. */
  icon?: IconSvgElement;

  /** Conteúdo no final, como botões de ação. */
  children?: React.ReactNode;
}

/**
 * Cabeçalho de página com título e, opcionalmente, botões de ação.
 */
export function PageHeader({ title, subtitle, icon, children }: Props) {
  return (
    <header className="flex flex-col sm:flex-row gap-4 justify-between items-center">
      <div className="flex flex-col xs:flex-row items-center gap-2">
        {/* Ícone */}
        {icon && (
          <div className="bg-accent rounded-md p-2 xs:self-start">
            <HugeiconsIcon icon={icon} className="size-9" />
          </div>
        )}

        <div>
          {/* Título */}
          <h2 className="font-semibold text-3xl text-center xs:text-start">{title}</h2>
          {/* Subtítulo */}
          <p className="text-muted-foreground text-center xs:text-start">{subtitle}</p>
        </div>
      </div>

      {/* End Content */}
      <div>{children}</div>
    </header>
  );
}
