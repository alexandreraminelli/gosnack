import UnitNotFound from "@/app/(private)/unidades/[unitId]/[...not-found]/page";
import { UnitDetail } from "@/app/(private)/unidades/[unitId]/_components/unit-detail";
import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { SetBreadcrumbLabel } from "@/features/navigation";
import { getUnit } from "@/features/units";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui/primitives/tabs";
import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

/* Props -------------------------------------------------------------------- */
/**
 * Props da página de detalhes da unidade.
 */
type UnitPageProps = { params: Promise<{ unitId: string }> };

/* Metadata ----------------------------------------------------------------- */
/**
 * Metadados da página de detalhes da unidade.
 */
export async function generateMetadata({ params }: UnitPageProps): Promise<Metadata> {
  const texts = await getTranslations("core.entities.unit.actions.view");
  const { unitId } = await params;
  const unit = await getUnit(unitId);

  return {
    title: texts("title", { unitName: unit?.name ?? "" }),
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de detalhes da unidade
 */
export default async function UnitPage({ params }: UnitPageProps) {
  // Obter unidade
  const { unitId } = await params;
  const unit = await getUnit(unitId);

  // Não encontrado
  if (!unit) {
    return <UnitNotFound />;
  }
  // Exibir detalhes
  return (
    <>
      {/* Breadcrumb */}
      <SetBreadcrumbLabel label={unit.name} />

      <UnitPageContent unit={unit} />
    </>
  );
}

function UnitPageContent({ unit }: { unit: SchoolUnit }) {
  const texts = useTranslations("core");

  return (
    <main className="space-y-3">
      {/* Header */}
      <header>
        <TitleWithIcon level="h2" title={texts("entities.unit.actions.view.title", { unitName: unit.name })} icon={ICONS.entities.unit} />
      </header>

      <Tabs>
        <TabsList variant="line">
          <TabsTrigger value="details">Detalhes</TabsTrigger>
          <TabsTrigger value="cafeterias">Lanchonetes</TabsTrigger>
        </TabsList>

        {/* Detalhes */}
        <TabsContent value="details">
          <UnitDetail unit={unit} />
        </TabsContent>

        {/* Lanchonetes */}
        <TabsContent value="cafeterias">{/* TODO: Adicionar lista de lanchonetes */}</TabsContent>
      </Tabs>
    </main>
  );
}
