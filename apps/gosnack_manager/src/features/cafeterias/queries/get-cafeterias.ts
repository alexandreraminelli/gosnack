import { QueryError } from "@/core/errors/query-error";
import { ListParams } from "@/core/supabase/helpers/types";
import { createClient } from "@/core/supabase/server";
import { getCafeterias as fetchCafeterias, type CafeteriaWithUnitName } from "@/domains/cafeterias";

/* Types -------------------------------------------------------------------- */
/**
 * Dados da listagem de lanchonetes.
 */
export type CafeteriaListData = {
  cafeterias: CafeteriaWithUnitName[];
  total: number;
};

/* Query -------------------------------------------------------------------- */
/**
 * Query para obter a lista de lanchonetes.
 */
export async function getCafeterias(params: ListParams = {}): Promise<CafeteriaListData> {
  const supabase = await createClient();
  //  Executar consulta na API
  const result = await fetchCafeterias(supabase, params);

  // Verificar se houve erro
  if (!result.success) throw new QueryError("getCafeterias", result.code);
  // Sucesso: retorna lanchonetes e lista
  return { cafeterias: result.data, total: result.total };
}
