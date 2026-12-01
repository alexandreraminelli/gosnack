import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { TitleWithSubtitle } from "@/ui/typography/components/title-with-subtitle";
import { IconSvgElement } from "@hugeicons/react";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link PageHeader}.
 */
interface PageHeaderProps {
  /** Título do cabeçalho. */
  title: string;
  /** Subtítulo do cabeçalho. */
  subtitle?: string;

  /** Ícone no início do título. */
  icon?: IconSvgElement;

  /** Conteúdo no final, como botões de ação. */
  children?: React.ReactNode;
}

/* Component ---------------------------------------------------------------- */
/**
 * Cabeçalho de página com título e, opcionalmente, botões de ação.
 */
export function PageHeader({ title, subtitle, icon, children }: PageHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row gap-4 justify-between items-center">
      {/* Título */}
      {icon ? <TitleWithIcon level="h2" title={title} subtitle={subtitle} icon={icon} /> : <TitleWithSubtitle level="h2" title={title} subtitle={subtitle} />}

      {/* End Content */}
      <div>{children}</div>
    </header>
  );
}
