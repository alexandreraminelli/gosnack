import { QueryError } from "@/core/errors/query-error";
import { createClient } from "@/core/supabase/server";
import { countUnits } from "@/domains/units";

/**
 * Query que obtém a contagem total de unidades escolares.
 */
export async function getUnitCount(): Promise<number> {
  const supabase = await createClient();

  // Executar consulta na API
  const result = await countUnits(supabase);

  // Verificar se houve erro
  if (!result.success) {
    throw new QueryError("getUnitCount", result.code);
  }
  // Sucesso
  return result.count;
}
