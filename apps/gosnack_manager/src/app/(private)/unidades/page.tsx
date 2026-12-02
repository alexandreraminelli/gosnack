import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { Button } from "@/ui/primitives/button";
import { PageHeader } from "@/ui/shared/layout/headers/page-header";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import Link from "next/link";

/**
 * Página de gerenciamento de unidades escolares.
 */
export default function ManageUnitsPage() {
  const texts = useTranslations("core.entities.unit");

  return (
    <section className="space-y-4">
      {/* Header */}
      <PageHeader title={texts("management.title")} subtitle={texts("management.subtitle")} icon={ICONS.entities.unit}>
        {/* Botão de Adicionar Unidade */}
        <Button nativeButton={false} render={<Link href={ROUTES.units.add} />}>
          <HugeiconsIcon icon={ICONS.actions.create} />
          <span>{texts("actions.add.label")}</span>
        </Button>
      </PageHeader>

      {/* List */}
      {/* TODO: Lista de Unidades */}
      <main>Lista de Unidades</main>
    </section>
  );
}
