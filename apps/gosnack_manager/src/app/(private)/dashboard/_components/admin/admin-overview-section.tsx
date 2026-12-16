import { ICONS } from "@/core/constants/icons";
import { ROUTES } from "@/core/constants/navigation/routes";
import { getCafeteriaCount } from "@/features/cafeterias";
import { getUnitCount } from "@/features/units";
import { OverviewCardList, type OverviewCardProps } from "@/ui/shared/cards/overview-card";
import { useTranslations } from "next-intl";

/**
 * Cards de resumo do dashboard.
 */
export function AdminOverviewSection() {
  const texts = useTranslations("core");

  // Valores
  const summaryItems: OverviewCardProps[] = [
    // Unidades
    {
      label: texts("entities.unit.plural"),
      value: getUnitCount(),
      icon: ICONS.entities.unit,
      link: {
        label: texts("entities.unit.actions.list.cta"),
        href: ROUTES.units.list,
      },
    },
    // Lanchonetes
    {
      label: texts("entities.cafeteria.plural"),
      value: getCafeteriaCount(),
      icon: ICONS.entities.cafeteria,
      link: {
        label: texts("entities.cafeteria.actions.list.cta"),
        href: ROUTES.cafeterias.list,
      },
    },
    // Usuários
    {
      label: texts("entities.user.plural"),
      value: 150, // TODO(users): Obter quantidade de usuários
      icon: ICONS.users.all,
    },
    // Funcionários
    // Pedidos semana
    {
      label: texts("entities.order.plural"),
      value: 120, // TODO(orders): Obter quantidade de pedidos da semana
      icon: ICONS.entities.order,
    },
  ];

  // TODO: Cards de resumo
  return (
    <section className="space-y-4">
      {/* Título */}
      <header>
        <h2 className="text-2xl font-bold">{texts("navigation.groups.overview")}</h2>
      </header>

      {/* Cards */}
      <OverviewCardList items={summaryItems} />
    </section>
  );
}
