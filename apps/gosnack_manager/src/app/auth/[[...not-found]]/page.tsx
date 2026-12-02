import { ICONS } from "@/core/constants/icons";
import { IMAGES } from "@/core/constants/images";
import { ROUTES } from "@/core/constants/navigation/routes";
import { Button } from "@/ui/primitives/button";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";

/**
 * Página de erro 404 para rota de autenticação.
 */
export default function AuthNotFound() {
  const texts = useTranslations("core");

  return (
    <EmptyMessage title={texts("error.notFoundPage.title")} description={[texts("error.notFoundPage.description1")]} image={IMAGES.illustrations.notFound}>
      {/* Botão de ir pro login */}
      <Button size="lg" nativeButton={false} render={<Link href={ROUTES.auth.login} />}>
        <HugeiconsIcon icon={ICONS.auth.login} />
        <span>{texts("auth.backToLogin")}</span>
      </Button>
    </EmptyMessage>
  );
}
