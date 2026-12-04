import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { EditUnitDialog, UnitImage, UnitImageUpload } from "@/features/units";
import { Button } from "@/ui/primitives/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader } from "@/ui/primitives/card";
import { FieldGroup } from "@/ui/primitives/field";
import { ReadOnlyField } from "@/ui/shared/form/read-only-field";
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

      <main className="grid grid-cols-[repeat(auto-fill,minmax(var(--container-sm),1fr))] gap-4 *:h-fit">
        {/* Detalhes */}
        <Card>
          <CardHeader>
            <Heading level="h3">{texts("common.detail.plural")}</Heading>
            {/* Botão de editar */}
            <CardAction>
              <EditUnitDialog unit={unit} />
            </CardAction>
          </CardHeader>

          <CardContent>
            <FieldGroup className="max-w-sm">
              {/* Nome da unidade */}
              <ReadOnlyField label={texts("entities.unit.fields.name.label")} value={unit.name} />
              {/* Endereço */}
              <ReadOnlyField label={texts("entities.unit.fields.address.label")} value={unit.address} />
            </FieldGroup>
          </CardContent>
        </Card>

        {/* Imagem */}
        <Card>
          <CardHeader>
            <Heading level="h3">{texts("common.image.singular")}</Heading>
          </CardHeader>
          <CardContent>
            <UnitImage src={unit.image_url} alt={unit.name} className="mx-auto aspect-video" />
            <UnitImageUpload unitId={unit.id} />
          </CardContent>
        </Card>

        {/* Habilitar e desabilitar */}
        <Card>
          <CardHeader>
            <Heading level="h3">{texts(unit.active ? "entities.unit.actions.disable.label" : "entities.unit.actions.active.label")}</Heading>
          </CardHeader>
          <CardContent>{texts(unit.active ? "entities.unit.actions.disable.description" : "entities.unit.actions.active.description")}</CardContent>
          <CardFooter>
            <Button variant={unit.active ? "destructive" : "default"}>{texts(unit.active ? "entities.unit.actions.disable.label" : "entities.unit.actions.active.label")}</Button>
          </CardFooter>
        </Card>
      </main>
    </section>
  );
}
