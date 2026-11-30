import { Card } from "@/ui/primitives/card";
import { useTranslations } from "next-intl";

/**
 * Dashboard para administradores do sistema.
 */
export function AdminDashboard() {
  return (
    <div>
      <SummarySection />
    </div>
  );
}

/**
 * Cards de resumo do dashboard.
 */
function SummarySection() {
  const texts = useTranslations("core");

  // TODO: Cards de resumo
  return (
    <section>
      <h2 className="text-2xl font-bold">{texts("navigation.groups.overview")}</h2>
      TODO: Quantidade de unidades, lanchonetes, usuários, pedidos, etc
    </section>
  );
}
