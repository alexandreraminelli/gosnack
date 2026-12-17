import { mapCollectionError, mapCommonError } from "@/core/supabase/errors/map-postgres-error";
import { escapeLike, getPageRange } from "@/core/supabase/helpers/query-helpers";
import { CountResult, CreateRecordResult, GetCollectionResult, GetRecordResult, ListParams, TypedSupabaseClient } from "@/core/supabase/helpers/types";
import { CreateCafeteriaField } from "@/domains/cafeterias/schemas/cafeteria-schema";
import { Cafeteria, CafeteriaInsert, CafeteriaWithUnitName } from "@/domains/cafeterias/types/cafeteria";

/* -------------------------------------------------------------------------- */
/*                                   Create                                   */
/* -------------------------------------------------------------------------- */
/**
 * Tipagem do resultado da operação de criação de lanchonete.
 */
type CreateCafeteriaResult = CreateRecordResult<
  { id: string }, // sucesso
  // erros:
  { code: "duplicate"; field: CreateCafeteriaField } | { code: "unitNotFound" }
>;
/**
 * Cria uma nova lanchonete no banco de dados.
 */
export async function createCafeteria(supabase: TypedSupabaseClient, input: CafeteriaInsert): Promise<CreateCafeteriaResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("cafeteria").insert(input).select("id, name").single();

  // Se houver erro
  if (error) {
    return {
      success: false,
      code: mapCollectionError(error),
    };
  }
  return { success: true, id: data.id }; // sucesso
}

/* -------------------------------------------------------------------------- */
/*                                    Read                                    */
/* -------------------------------------------------------------------------- */

/* Count -------------------------------------------------------------------- */
/**
 * Obtém a contagem total de lanchonetes no banco de dados.
 */
export async function countCafeterias(supabase: TypedSupabaseClient): Promise<CountResult> {
  // Executar consulta
  const { count, error } = await supabase
    .from("cafeteria") // Tabela
    .select("", { count: "exact" }) // Contagem exata
    .eq("marked_for_deletion", false); // Não contar self-deleted

  // Se houver erro
  if (error) {
    return {
      success: false,
      code: mapCollectionError(error),
    };
  }
  return { success: true, count: count ?? 0 };
}

/* Get Collection ----------------------------------------------------------- */
/**
 * Parâmetros de listagem de lanchonetes.
 */
type GetCafeteriasParams = ListParams & {
  /** Filtro de unidade. */
  unitId?: string;
};
/**
 * Busca lanchonetes no banco de dados.
 */
export async function getCafeterias(supabase: TypedSupabaseClient, { search, unitId, page, pageSize }: GetCafeteriasParams = {}): Promise<GetCollectionResult<CafeteriaWithUnitName>> {
  // Intervalos para paginação
  const { from, to } = getPageRange(page, pageSize);

  // Query de consulta
  let query = supabase
    .from("cafeteria") // tabela
    .select("*, unit:school_unit(name)", { count: "exact" }) // selecionar colunas, nome da unidade e contagem
    .eq("marked_for_deletion", false) // ignorar lanchonetes self-deleted
    .order("name") // ordenar por nome
    .range(from, to); // Intervalo de paginação

  // Se houver termo de pesquisa
  const term = search?.trim();
  if (term) query = query.ilike("name", `%${escapeLike(term)}%`);

  // Se houver filtro de unidade
  if (unitId) query = query.eq("school_unit_id", unitId);

  // Realizar consulta no banco de dados
  const { data, count, error } = await query;

  // Se houver erro
  if (error)
    return {
      success: false,
      code: mapCollectionError(error),
    };
  return { success: true, data: data ?? [], total: count ?? 0 }; // Sucesso
}

/* Get Record --------------------------------------------------------------- */
/**
 * Busca uma lanchonete específica pelo ID.
 */
export async function getCafeteriaById(supabase: TypedSupabaseClient, cafeteriaId: string): Promise<GetRecordResult<Cafeteria>> {
  // Realizar consulta
  const { data, error } = await supabase
    .from("cafeteria") // Tabela
    .select("*")
    .eq("id", cafeteriaId) // Filtrar pelo ID
    .eq("marked_for_deletion", false) // Ignorar self-deleted
    .maybeSingle(); // Única linha

  // Se houver erro
  if (error) {
    return {
      success: false,
      code: mapCommonError(error),
    };
  }
  // Se não houver dados
  if (!data) return { success: false, code: "notFound" };
  // Sucesso
  return { success: true, data };
}

/* -------------------------------------------------------------------------- */
/*                                   Update                                   */
/* -------------------------------------------------------------------------- */
