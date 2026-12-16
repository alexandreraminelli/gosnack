import { QueryError } from "@/core/errors/query-error";
import { createClient } from "@/core/supabase/server";
import { countCafeterias } from "@/domains/cafeterias";

/**
 * Query que obtém a contagem total de lanchonetes.
 */
export async function getCafeteriaCount(): Promise<number> {
  const supabase = await createClient();

  // Executar consulta na API
  const result = await countCafeterias(supabase);

  // Verificar se houve erro
  if (!result.success) {
    throw new QueryError("getCafeteriaCount", result.code);
  }
  // Sucesso
  return result.count;
}
