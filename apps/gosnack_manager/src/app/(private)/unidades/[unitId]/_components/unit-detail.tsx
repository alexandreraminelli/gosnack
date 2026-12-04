import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { EditUnitDialog, UnitImageUpload } from "@/features/units";
import { Card, CardAction, CardContent, CardHeader } from "@/ui/primitives/card";
import { FieldGroup } from "@/ui/primitives/field";
import { ReadOnlyField } from "@/ui/shared/form/read-only-field";
import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { Heading } from "@/ui/typography/heading";
import { useTranslations } from "next-intl";
import Image from "next/image";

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
            {unit.image_url ? <Image src={unit.image_url} alt={unit.name} width={200} height={100} /> : <span>Sem imagem</span>}
            <UnitImageUpload unitId={unit.id} />
          </CardContent>
        </Card>
      </main>
    </section>
  );
}
