import { mapCollectionError, mapCommonError, uniqueViolationColumn } from "@/core/supabase/errors/map-postgres-error";
import { PostgresErrorCode } from "@/core/supabase/errors/postgres-error-code";
import { escapeLike, getPageRange } from "@/core/supabase/helpers/query-helpers";
import { ApiResult, CountResult, CreateRecordResult, GetCollectionOptionsResult, GetCollectionResult, GetRecordResult, ListParams, UpdateRecordResult, type TypedSupabaseClient } from "@/core/supabase/helpers/types";
import { TablesUpdate } from "@/core/supabase/supabase";
import { UnitInput } from "@/domains/units/schemas/school-unit-schema";
import { SchoolUnit } from "@/domains/units/types/school-unit";
import { PostgrestError } from "@supabase/supabase-js";

/* Types -------------------------------------------------------------------- */

/**
 * Campos de texto da unidade que podem ser editados e são usados na criação.
 */
type UnitField = "name" | "address";

/**
 * Campos editáveis da unidade escolar.
 */
type UnitUpdate = Pick<TablesUpdate<"school_unit">, UnitField | "image_url">;

/* Helpers ------------------------------------------------------------------ */

/**
 * Extrai o campo que causou a violação de unicidade a partir da mensagem de erro do Postgres.
 */
function duplicateUnitField(error: PostgrestError): UnitField {
  // Tentar extrair coluna da mensagem de erro, senão usa a mensagem inteira
  const source = uniqueViolationColumn(error) ?? error.message;
  return source.includes("address") ? "address" : "name";
}

/* -------------------------------------------------------------------------- */
/*                                   Create                                   */
/* -------------------------------------------------------------------------- */
/**
 * Tipagem do resultado da operação de criação de unidade.
 */
type CreateUnitResult = CreateRecordResult<
  { id: string }, // sucesso
  { code: "duplicate"; field: UnitField } // erro
>;
/**
 * Cria uma nova unidade no banco de dados.
 */
export async function createUnit(supabase: TypedSupabaseClient, input: UnitInput): Promise<CreateUnitResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("school_unit").insert(input).select("id").single();

  // Verificar se houve erro
  if (error) {
    return {
      success: false,
      code: mapCollectionError(error),
    };
  }
  return { success: true, id: data.id };
}

/* -------------------------------------------------------------------------- */
/*                                    Read                                    */
/* -------------------------------------------------------------------------- */

/* Count -------------------------------------------------------------------- */
/**
 * Obtém a contagem total de unidades escolares no banco de dados.
 */
export async function countUnits(supabase: TypedSupabaseClient): Promise<CountResult> {
  // Executar consulta
  const { count, error } = await supabase
    .from("school_unit") // Tabela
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
 * Busca unidades escolares no banco de dados.
 */
export async function getUnits(supabase: TypedSupabaseClient, { search, page, pageSize }: ListParams = {}): Promise<GetCollectionResult<SchoolUnit>> {
  // Intervalos para paginação
  const { from, to } = getPageRange(page, pageSize);

  // Query de consulta
  let query = supabase
    .from("school_unit")
    .select("*", { count: "exact" })
    .eq("marked_for_deletion", false) // não obter unidades self-deleted
    .order("name") // ordenar por nome
    .range(from, to); // Intervalo para paginação

  // Se houver termo de pesquisa
  const term = search?.trim();
  if (term) query = query.ilike("name", `%${escapeLike(term)}%`);

  // Realizar consulta no banco de dados
  const { data, count, error } = await query;

  // Se houver erro
  if (error)
    return {
      success: false,
      code: mapCollectionError(error),
    };
  // Se houver sucesso, retornar dados
  return { success: true, data: data ?? [], total: count ?? 0 };
}

/* Get Collection As Option ------------------------------------------------- */
/**
 * Tipagem das opções de unidades para seleção.
 */
type UnitOption = Pick<SchoolUnit, "id" | "name">;
/**
 * Parâmetros da action de obtenção das opções de unidades.
 */
type GetUnitOptionsParams = {
  /** Se deve obter somente unidades ativas. */
  onlyActive?: boolean;
};
/**
 * Lista `id` e `name` das unidades cadastradas, ordenadas por nome, para
 * campos de seleção.
 */
export async function getUnitOptions(supabase: TypedSupabaseClient, { onlyActive = false }: GetUnitOptionsParams): Promise<GetCollectionOptionsResult<UnitOption>> {
  // Query de consulta
  let query = supabase
    .from("school_unit")
    .select("id, name") // obter apenas ID e nome
    .eq("marked_for_deletion", false) // não obter unidades self-deleted
    .order("name"); // ordem alfabética por nome

  // Se deve obter somente unidades ativas
  if (onlyActive) query = query.eq("active", true);

  // Realizar consulta no banco de dados
  const { data, error } = await query;

  // Se houver erro
  if (error) return { success: false, code: mapCollectionError(error) };

  return { success: true, data }; // Sucesso
}

/* Get Record --------------------------------------------------------------- */
/**
 * Busca uma unidade específica pelo ID.
 */
export async function getUnitById(supabase: TypedSupabaseClient, unitId: string): Promise<GetRecordResult<SchoolUnit>> {
  // Realizar consulta
  const { data, error } = await supabase
    .from("school_unit")
    .select("*")
    .eq("id", unitId) // Filtrar pelo ID
    .eq("marked_for_deletion", false) // Não obter unidades marcadas para exclusão
    .maybeSingle(); // Uma única linha

  // Se houver erro
  if (error)
    return {
      success: false,
      code: mapCommonError(error),
    };
  // Se não houver dados
  if (!data) return { success: false, code: "notFound" };
  // Se houver sucesso, retornar dados
  return { success: true, data };
}

/* -------------------------------------------------------------------------- */
/*                                   Update                                   */
/* -------------------------------------------------------------------------- */

/**
 * Atualiza uma unidade não self-deleted.
 */
async function patchUnit(supabase: TypedSupabaseClient, id: string, patch: TablesUpdate<"school_unit">) {
  // Executar atualização no banco de dados
  const { data, error } = await supabase
    .from("school_unit") // tabela
    .update(patch)
    .eq("id", id)
    .eq("marked_for_deletion", false)
    .select("id")
    .maybeSingle();

  // found: false = ID inexistente ou RLS bloqueou acesso
  return { error, found: data !== null };
}

/**
 * Resultado da operação de edição de campos de texto da unidade.
 */
type UpdateUnitResult = UpdateRecordResult<{
  code: "duplicate";
  field: UnitField;
}>;
/**
 * Atualizar os campos de texto informados de uma unidade.
 */
export async function updateUnit(supabase: TypedSupabaseClient, id: string, patch: UnitUpdate): Promise<UpdateUnitResult> {
  // Executar atualização no Supabase
  const { error, found } = await patchUnit(supabase, id, patch);

  // Se houve erro
  if (error) {
    return error.code === PostgresErrorCode.uniqueViolation
      ? // Erro duplicada
        { success: false, code: "duplicate", field: duplicateUnitField(error) }
      : // Outro erro
        { success: false, code: mapCommonError(error) };
  }

  return found ? { success: true } : { success: false, code: "notFound" };
}

/**
 * Ativa ou desativa uma unidade.
 *
 * @param supabase Cliente Supabase
 * @param id ID da unidade
 * @param active Novo estado da unidade (true = ativar, false = desativar)
 */
export async function toggleUnitActive(supabase: TypedSupabaseClient, id: string, active: boolean): Promise<ApiResult> {
  // Executar atualização no Supabase
  const { error, found } = await patchUnit(supabase, id, { active });

  // Se houve erro
  if (error) {
    return { success: false, code: mapCommonError(error) };
  }

  return found ? { success: true } : { success: false, code: "notFound" };
}
