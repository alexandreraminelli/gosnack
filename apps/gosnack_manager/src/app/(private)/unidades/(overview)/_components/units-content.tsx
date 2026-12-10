import { DEFAULT_PAGE_SIZE } from "@/core/constants/pagination";
import { parseListParams, RawSearchParams } from "@/core/lib/search-params";
import { getUnits, UnitList } from "@/features/units";
import { connection } from "next/server";

/**
 * Conteúdo da página de gerenciamento de unidades escolares.
 *
 * Exibe a lista de unidades com base nos parâmetros de busca fornecidos.
 */
export async function UnitsContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  await connection(); // Garantir conexão com o banco de dados

  // Parâmetros pra busca de unidades
  const { search, page } = parseListParams(await searchParams);

  // Buscar unidades no banco de dados
  const { units, total } = await getUnits({ search, page, pageSize: DEFAULT_PAGE_SIZE });

  return <UnitList units={units} total={total} page={page} pageSize={DEFAULT_PAGE_SIZE} search={search} />;
}
