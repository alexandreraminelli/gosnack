/* Props -------------------------------------------------------------------- */

import { IMAGES } from "@/core/constants/images";
import { getUnit } from "@/features/units";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { Metadata } from "next";
import { useTranslations } from "next-intl";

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

  return (
    <section>
      <p>Nome: {unit?.name}</p>
      <p>Endereço: {unit?.address}</p>
    </section>
  );
}

/* Not Found Message -------------------------------------------------------- */
/**
 * Mensagem de unidade não encontrada.
 */
function UnitNotFound() {
  const texts = useTranslations("core.entities.unit.actions.view.error.notFound");

  return <EmptyMessage title={texts("title")} description={[texts("description")]} image={IMAGES.illustrations.schoolUnit} />;
}
