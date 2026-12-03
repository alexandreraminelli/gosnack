import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { EditUnitDialog } from "@/features/units";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/ui/primitives/card";
import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { Heading } from "@/ui/typography/heading";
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
  const texts = useTranslations("core");

  return (
    <section className="space-y-6">
      <header>
        <TitleWithIcon level="h2" title={texts("entities.unit.actions.view.title", { unitName: unit.name })} icon={ICONS.entities.unit} />
      </header>

      <main className="grid grid-cols-[repeat(auto-fill,minmax(var(--container-sm),1fr))] gap-4">
        {/* Detalhes */}
        <Card>
          <CardHeader>
            <Heading level="h3">{texts("common.detail.plural")}</Heading>
            <CardAction>
              <EditUnitDialog unit={unit} />
            </CardAction>
          </CardHeader>

          <CardContent>{/* TODO(Unit): Form de editar nome e endereço da unidade */}</CardContent>
          <div></div>
        </Card>

        <Card>
          <CardHeader>
            <Heading level="h3">{texts("common.image.singular")}</Heading>
          </CardHeader>
        </Card>

        {/* Imagem */}
        {/* TODO(Edit Unit): Upload de imagem da unidade */}
      </main>
    </section>
  );
}
