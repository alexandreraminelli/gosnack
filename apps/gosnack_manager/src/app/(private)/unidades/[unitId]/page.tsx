import UnitNotFound from "@/app/(private)/unidades/[unitId]/[...not-found]/page";
import { UnitDetail } from "@/app/(private)/unidades/[unitId]/_components/unit-detail";
import { SetBreadcrumbLabel } from "@/features/navigation";
import { getUnit } from "@/features/units";
import { Metadata } from "next";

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
  const { unitId } = await params;
  const unit = await getUnit(unitId);

  return {
    title: unit?.name,
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de detalhes da unidade
 */
export default async function UnitDetailPage({ params }: UnitPageProps) {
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

      {/* Detalhes */}
      <UnitDetail unit={unit} />
    </>
  );
}
