import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { EditUnitForm, ToggleUnitActiveDialog, UnitImage, UnitImageUpload } from "@/features/units";
import { Button } from "@/ui/primitives/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader } from "@/ui/primitives/card";
import { FieldGroup } from "@/ui/primitives/field";
import { ReadOnlyField } from "@/ui/shared/form/read-only-field";
import { ResponsiveOverlayForm } from "@/ui/shared/overlay/responsive-overlay-form";
import { Heading } from "@/ui/typography/heading";
import { HugeiconsIcon } from "@hugeicons/react";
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
    <section className="grid grid-cols-[repeat(auto-fill,minmax(var(--container-sm),1fr))] gap-4 *:h-fit">
      {/* Detalhes */}
      <Card>
        <CardHeader>
          <Heading level="h3">{texts("common.detail.plural")}</Heading>
          {/* Botão de editar */}
          <CardAction>
            <ResponsiveOverlayForm
              trigger={{
                render: <Button variant="outline" />,
                label: (
                  <>
                    <HugeiconsIcon icon={ICONS.actions.edit} />
                    {texts("entities.unit.actions.edit.label")}
                  </>
                ),
              }}
              title={texts("entities.unit.actions.edit.label")}
            >
              <EditUnitForm unit={unit} />
            </ResponsiveOverlayForm>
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
          <Heading level="h3">{texts(`entities.unit.actions.toggleActive.${unit.active ? "disable" : "enable"}.label`)}</Heading>
        </CardHeader>
        <CardContent>{texts(`entities.unit.actions.toggleActive.${unit.active ? "disable" : "enable"}.description`)}</CardContent>
        <CardFooter>
          <ToggleUnitActiveDialog unit={unit} />
        </CardFooter>
      </Card>
    </section>
  );
}
