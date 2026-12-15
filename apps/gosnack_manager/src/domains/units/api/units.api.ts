import { CommonErrorCode, mapCommonError, uniqueViolationColumn } from "@/core/supabase/errors/map-postgres-error";
import { PostgresErrorCode } from "@/core/supabase/errors/postgres-error-code";
import { escapeLike, getPageRange } from "@/core/supabase/helpers/query-helpers";
import { type TypedSupabaseClient } from "@/core/supabase/helpers/types";
import { TablesUpdate } from "@/core/supabase/supabase";
import { CreateUnitInput } from "@/domains/units/schemas/create-unit-schema";
import { SchoolUnit } from "@/domains/units/types/school-unit";
import { PostgrestError } from "@supabase/supabase-js";

/* Types -------------------------------------------------------------------- */

/**
 * Campos de texto da unidade que podem ser editados e são usados na criação.
 */
export type UnitField = "name" | "address";

/**
 * Campos editáveis da unidade escolar.
 */
export type UnitUpdate = Pick<TablesUpdate<"school_unit">, "name" | "address" | "image_url">;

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
 * - Se a operação for bem-sucedida, retorna o ID da unidade criada.
 * - Se houver erro de duplicada, retorna o campo que causou o erro.
 * - Se houver outro erro, retorna apenas o código de erro.
 */
export type CreateUnitResult =
  | { success: true; id: string } // sucesso
  | { success: false; code: "duplicate"; field: UnitField } // erro duplicada
  | { success: false; code: Exclude<CommonErrorCode, "notFound"> };

/**
 * Cria uma nova unidade no banco de dados.
 */
export async function createUnit(supabase: TypedSupabaseClient, input: CreateUnitInput): Promise<CreateUnitResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("school_unit").insert(input).select("id").single();

  // Verificar se houve erro
  if (error) {
    if (error.code === PostgresErrorCode.uniqueViolation) {
      return { success: false, code: "duplicate", field: duplicateUnitField(error) };
    }
    const code = mapCommonError(error);
    // notFound não faz sentido aqui
    return { success: false, code: code === "notFound" ? "unknown" : code };
  }
  return { success: true, id: data.id };
}

/* -------------------------------------------------------------------------- */
/*                                    Read                                    */
/* -------------------------------------------------------------------------- */

/* Count -------------------------------------------------------------------- */

/**
 * Resultado da função {@link countUnits}.
 */
export type CountUnitsResult =
  | { success: true; count: number } // sucesso
  | { success: false; code: Exclude<CommonErrorCode, "notFound"> }; // erro
/**
 * Obtém a contagem total de unidades escolares no banco de dados.
 */
export async function countUnits(supabase: TypedSupabaseClient): Promise<CountUnitsResult> {
  // Executar consulta
  const { count, error } = await supabase.from("school_unit").select("", { count: "exact" });

  // Se houver erro
  if (error) {
    return {
      success: false,
      code: mapCommonError(error) === "forbidden" ? "forbidden" : "unknown",
    };
  }
  return { success: true, count: count ?? 0 };
}

/* Get All ------------------------------------------------------------------ */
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
export async function getUnits(supabase: TypedSupabaseClient, { search, page, pageSize }: GetUnitsParams = {}): Promise<GetUnitsResult> {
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
      code: mapCommonError(error) === "forbidden" ? "forbidden" : "unknown",
    };
  // Se houver sucesso, retornar dados
  return { success: true, units: data ?? [], total: count ?? 0 };
}

/* Get One ------------------------------------------------------------------ */

/**
 * Tipagem do resultado da função {@link getUnitById}.
 */
export type GetUnitByIdResult =
  | {
      success: true;
      unit: SchoolUnit;
    }
  | {
      success: false;
      code: "notFound" | "forbidden" | "unknown";
    };

/**
 * Busca uma unidade específica pelo ID.
 */
export async function getUnitById(supabase: TypedSupabaseClient, unitId: string): Promise<GetUnitByIdResult> {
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
      code: mapCommonError(error) === "forbidden" ? "forbidden" : "unknown",
    };
  // Se não houver dados
  if (!data) return { success: false, code: "notFound" };
  // Se houver sucesso, retornar dados
  return { success: true, unit: data };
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
export type UpdateUnitResult =
  | { success: true } // sucesso
  | { success: false; code: "duplicate"; field: "name" | "address" } // duplicado
  | { success: false; code: CommonErrorCode }; // outro erro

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
 * Resultado da operação de ativação/desativação de uma unidade.
 */
export type ToggleUnitActiveResult =
  | { success: true } // sucesso
  | { success: false; code: "notFound" | "forbidden" | "unknown" }; // erro

/**
 * Ativa ou desativa uma unidade.
 *
 * @param supabase Cliente Supabase
 * @param id ID da unidade
 * @param active Novo estado da unidade (true = ativar, false = desativar)
 */
export async function toggleUnitActive(supabase: TypedSupabaseClient, id: string, active: boolean): Promise<ToggleUnitActiveResult> {
  // Executar atualização no Supabase
  const { error, found } = await patchUnit(supabase, id, { active });

  // Se houve erro
  if (error) {
    return { success: false, code: mapCommonError(error) };
  }

  return found ? { success: true } : { success: false, code: "notFound" };
}
