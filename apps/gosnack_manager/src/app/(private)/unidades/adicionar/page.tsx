import { ICONS } from "@/core/constants/icons";
import { IMAGES } from "@/core/constants/images";
import { CreateUnitForm } from "@/features/units";
import { ContentWithSideImage } from "@/ui/shared/layout/grid/content-with-side-image";
import { TitleWithIcon } from "@/ui/typography/components/title-with-icon";
import { useTranslations } from "next-intl";

/**
 * Página de adicionar uma nova unidade escolar.
 */
export default function AddUnitPage() {
  const texts = useTranslations("core.entities.unit.actions.add");

  return (
    <ContentWithSideImage image={IMAGES.illustrations.schoolUnit}>
      <div className="space-y-8">
        {/* Header */}
        <TitleWithIcon level="h2" title={texts("labelFull")} subtitle={texts("subtitle")} icon={ICONS.actions.create} />

        {/* TODO: Form Criar Unidade */}
        <CreateUnitForm />
      </div>
    </ContentWithSideImage>
  );
}
