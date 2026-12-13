"use client";

import { ICONS } from "@/core/constants/icons";
import { IMAGES } from "@/core/constants/images";
import { Button } from "@/ui/primitives/button";
import EmptyMessage from "@/ui/shared/feedback/empty-message";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";

/**
 * Página de erro para a listagem de unidades escolares.
 */
export default function UnitsError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const commonTexts = useTranslations("core.actions");
  const texts = useTranslations("core.entities.unit.actions.list.error");

  return (
    <EmptyMessage title={texts("title")} description={[texts("unknown")]} image={IMAGES.illustrations.error}>
      <Button onClick={reset}>
        <HugeiconsIcon icon={ICONS.actions.reload} />
        {commonTexts("retry")}
      </Button>
    </EmptyMessage>
  );
}
