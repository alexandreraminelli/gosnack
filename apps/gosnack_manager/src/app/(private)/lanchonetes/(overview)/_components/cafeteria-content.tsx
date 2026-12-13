import { DEFAULT_PAGE_SIZE } from "@/core/constants/pagination";
import { parseListParams, RawSearchParams } from "@/core/lib/search-params";
import { CafeteriaList, getCafeterias } from "@/features/cafeterias";
import { connection } from "next/server";

/**
 * Conteúdo da página de gerenciamento de lanchonetes.
 *
 * Exibe a lista de lanchonetes com base nos parâmetros de busca fornecidos.
 */
export async function CafeteriaContent({ searchParams }: { searchParams: Promise<RawSearchParams> }) {
  await connection(); // Garantir conexão com o banco de dados

  // Parâmetros pra busca de lanchonetes
  const { search, page } = parseListParams(await searchParams);

  // Buscar lanchonetes no banco de dados
  const { cafeterias, total } = await getCafeterias({ search, page, pageSize: DEFAULT_PAGE_SIZE });

  return <CafeteriaList cafeterias={cafeterias} total={total} page={page} pageSize={DEFAULT_PAGE_SIZE} search={search} />;
}
