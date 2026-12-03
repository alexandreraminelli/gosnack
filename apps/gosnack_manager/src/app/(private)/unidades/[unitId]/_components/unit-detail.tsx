import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { useTranslations } from "next-intl";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link UnitDetail}.
 */
interface UnitDetailProps {
  unit: SchoolUnit;
}

/* Component ---------------------------------------------------------------- */
/**
 * Página de detalhes de uma unidade.
 */
export function UnitDetail({ unit }: UnitDetailProps) {
  const texts = useTranslations("core.entities.unit.actions.view");

  return (
    <section>
      <header>
        <TitleWithIcon level="h2" title={texts("title", { unitName: unit.name })} icon={ICONS.entities.unit} />
      </header>

      <main>
        {/* Detalhes */}
        {/* TODO(Edit Unit): Form de editar nome e endereço da unidade */}

        {/* Imagem */}
        {/* TODO(Edit Unit): Upload de imagem da unidade */}
      </main>
    </section>
  );
}
