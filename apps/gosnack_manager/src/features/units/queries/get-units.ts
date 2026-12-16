import { QueryError } from "@/core/errors/query-error";
import { ListParams } from "@/core/supabase/helpers/types";
import { createClient } from "@/core/supabase/server";
import { getUnits as fetchUnits, SchoolUnit } from "@/domains/units";

/**
 * Dados da listagem de unidades escolares.
 */
export type UnitListData = {
  units: SchoolUnit[];
  total: number;
};

/**
 * Query que lista as unidades escolares.
 *
 * @throws {QueryError} Se a consulta falhar.
 */
export async function getUnits(params: ListParams = {}): Promise<UnitListData> {
  const supabase = await createClient();
  // Executar consulta na API
  const result = await fetchUnits(supabase, params);

  // Verificar se houve erro
  if (!result.success) {
    throw new QueryError("getUnits", result.code);
  }
  // Sucesso: retornar unidades e lista
  return { units: result.data, total: result.total };
}
