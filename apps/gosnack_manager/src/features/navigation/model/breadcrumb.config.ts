import { ROUTES } from "@/core/constants/navigation/routes";

/**
 * Pedaço ("migalha") do breadcrumb.
 */
export type Crumb = {
  /** Rota do item. */
  href: string;
  /**
   * Rótulo do item.
   * `null` se for uma rota dinâmica cujo label ainda não foi carregado.
   */
  label: string | null;
};

/**
 * Labels de rotas estáticas.
 */
const STATIC_LABELS: Record<string, string> = {
  // TODO(Translations): Ver se é possível gerar esses labels a partir do arquivo de tradução.
  /* Unidades --------------------------------------------------------------- */
  [ROUTES.units.list]: "Gerenciar Unidades",
  [ROUTES.units.add]: "Adicionar",

  /* Lanchonetes ------------------------------------------------------------ */
  [ROUTES.cafeterias.list]: "Gerenciar Lanchonetes",
  [ROUTES.cafeterias.add]: "Adicionar",

  /* Usuários --------------------------------------------------------------- */
  [ROUTES.users.list]: "Gerenciar Usuários",
  [ROUTES.users.add]: "Adicionar",
};

/**
 * Rotas dinâmicas, cujo label é informado pela própria página.
 */
// TODO(Breadcrumb): Gerar rotas de forma mais eficiente e automática
const DYNAMIC_ROUTES: RegExp[] = [/^\/unidades\/[^/]+$/, /^\/lanchonetes\/[^/]+$/];

/**
 * Gerar a lista de itens do breadcrumb a partir do pathname.
 *
 * @param pathname Rota atual.
 * @param dynamicLabels Labels de rotas dinâmicas.
 */
export function buildBreadcrumbs(pathname: string, dynamicLabels: Record<string, string>): Crumb[] {
  const crumbs: Crumb[] = [{ href: ROUTES.home, label: "Início" }];

  if (pathname === ROUTES.home) return crumbs;

  let current = "";
  for (const segment of pathname.split("/").filter(Boolean)) {
    current += `/${segment}`;

    // Rota estática: label já foi carregado
    const staticLabel = STATIC_LABELS[current];
    if (staticLabel) {
      crumbs.push({ href: current, label: staticLabel });
      continue;
    }

    // Rota dinâmica: label ainda não foi carregado
    if (DYNAMIC_ROUTES.some((route) => route.test(current))) {
      crumbs.push({ href: current, label: dynamicLabels[current] ?? null });
      continue;
    }

    // Rota desconhecida
    break;
  }

  return crumbs;
}
