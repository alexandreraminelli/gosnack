import { Database } from "@/core/supabase/supabase";
import { CreateUnitInput } from "@/domains/units/schemas/create-unit-schema";
import { SchoolUnit } from "@/domains/units/types/school-unit";
import { SupabaseClient } from "@supabase/supabase-js";

/* Supabase Client ---------------------------------------------------------- */
type Client = SupabaseClient<Database>;

/* Create Unit -------------------------------------------------------------- */

/**
 * Tipagem do resultado da operação de criação de unidade.
 * - Se a operação for bem-sucedida, retorna o ID da unidade criada.
 * - Se houver erro, retorna o campo que causou o erro e o código do erro.
 */
export type CreateUnitResult = { success: true; id: string } | { success: false; field?: "name" | "address"; code: "duplicate" | "unknown" };

/**
 * Cria uma nova unidade no banco de dados.
 */
export async function createUnit(supabase: Client, input: CreateUnitInput): Promise<CreateUnitResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("school_unit").insert(input).select("id").single();

  // Verificar se houve erro
  if (error) {
    // TODO(Error): Mapear erros do Postgres para códigos de erro amigáveis
    if (error.code === "23505") {
      const field = error.message.includes("address") ? "address" : "name";
      return { success: false, field, code: "duplicate" };
    }
    return { success: false, code: "unknown" };
  }
  return { success: true, id: data.id };
}

/* Get Units ---------------------------------------------------------------- */

/**
 * Parâmetros para a função {@link getUnits}.
 */
export type GetUnitsParams = {
  /** Texto para filtrar pelo nome. */
  search?: string;

  /** Página atual. */
  page?: number;
  pageSize?: number;
};

/**
 * Resultado da função {@link getUnits}.
 */
export type GetUnitsResult =
  | { success: true; units: SchoolUnit[]; total: number } // Sucesso
  | { success: false; code: "forbidden" | "unknown" }; // Erro

/**
 * Busca unidades escolares no banco de dados.
 */
export async function getUnits(supabase: Client, { search, page = 1, pageSize = 10 }: GetUnitsParams): Promise<GetUnitsResult> {
  // Intervalos para paginação
  const from = (page - 1) * pageSize; // Intervalo inicial
  const to = from + pageSize - 1; // Intervalo final

  // Query de consulta
  let query = supabase
    .from("school_unit")
    .select("*", { count: "exact" })
    .order("name") // ordenar por nome
    .range(from, to); // Intervalo para paginação

  // Se houver, adicionar filtros de pesquisa
  if (search?.trim()) {
    query = query.ilike("name", `%${search.trim()}%`);
  }

  // Realizar consulta
  const { data, count, error } = await query;

  // Se houver erro
  if (error)
    return {
      success: false,
      // TODO(Error): Mapear erros do Postgres para códigos de erro amigáveis
      code: error.code === "42501" ? "forbidden" : "unknown",
    };
  // Se houver sucesso, retornar dados
  return { success: true, units: data ?? [], total: count ?? 0 };
}
