import { IMAGES } from "@/core/constants/images";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { useTranslations } from "next-intl";

/**
 * Mensagem de unidade não encontrada.
 */
export default function UnitNotFound() {
  const texts = useTranslations("core.entities.unit.actions.view.error.notFound");

  return <EmptyMessage title={texts("title")} description={[texts("description")]} image={IMAGES.illustrations.schoolUnit} />;
}
