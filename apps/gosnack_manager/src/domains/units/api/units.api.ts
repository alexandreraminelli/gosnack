import { PostgresErrorCode } from "@/core/supabase/errors/postgres-error-code";
import { Database } from "@/core/supabase/supabase";
import { CreateUnitInput } from "@/domains/units/schemas/create-unit-schema";
import { SchoolUnit } from "@/domains/units/types/school-unit";
import { SupabaseClient } from "@supabase/supabase-js";

/* Supabase Client ---------------------------------------------------------- */
type Client = SupabaseClient<Database>;

/* Helpers ------------------------------------------------------------------ */

/**
 * Descobrir qual campo violou a constraint `unique`.
 */
function duplicateField(message: string): "name" | "address" {
  return message.includes("school_unit_address_key") ? "address" : "name";
}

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
    if (error.code === PostgresErrorCode.uniqueViolation) {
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
    .eq("marked_for_deletion", false) // não obter unidades self-deleted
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
      code: error.code === PostgresErrorCode.insufficientPrivilege ? "forbidden" : "unknown",
    };
  // Se houver sucesso, retornar dados
  return { success: true, units: data ?? [], total: count ?? 0 };
}

/* Get Unit ----------------------------------------------------------------- */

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
export async function getUnitById(supabase: Client, unitId: string): Promise<GetUnitByIdResult> {
  // Realizar consulta
  const { data, error } = await supabase
    .from("school_unit")
    .select("*")
    .eq("id", unitId) // Filtrar pelo ID
    .eq("marked_for_deletion", false) // Não obter unidades marcadas para exclusão
    .maybeSingle(); // Uma única linha

  // Se houver erro
  if (error) {
    if (error.code === PostgresErrorCode.insufficientPrivilege) return { success: false, code: "forbidden" };
    if (error.code === PostgresErrorCode.invalidTextRepresentation) return { success: false, code: "notFound" };
    return { success: false, code: "unknown" };
  }
  // Se não houver dados
  if (!data) return { success: false, code: "notFound" };

  // Retornar dados
  return { success: true, unit: data };
}

/* Edit Text Fields --------------------------------------------------------- */

/**
 * Campos de texto da unidade que podem ser editados.
 */
export type UnitPatch = Partial<Pick<SchoolUnit, "name" | "address" | "image_url">>;

/**
 * Resultado da operação de edição de campos de texto da unidade.
 */
export type UpdateUnitResult =
  | { success: true } // sucesso
  | { success: false; code: "duplicate"; field: "name" | "address" } // duplicado
  | { success: false; code: "notFound" | "forbidden" | "unknown" }; // outro erro

/**
 * Atualizar os campos de texto informados de uma unidade.
 */
export async function updateUnit(supabase: Client, id: string, patch: UnitPatch): Promise<UpdateUnitResult> {
  // Executar atualização no Supabase
  const { data, error } = await supabase
    .from("school_unit") // tabela
    .update(patch) // campos a atualizar
    .eq("id", id) // filtrar pelo ID
    .eq("marked_for_deletion", false) // não atualizar unidades marcadas para exclusão
    .select("id") // Selecionar unidade atualizada
    .maybeSingle(); // Uma única linha

  // Se houve erro
  if (error) {
    if (error.code === PostgresErrorCode.uniqueViolation) return { success: false, code: "duplicate", field: duplicateField(error.message) };
    if (error.code === PostgresErrorCode.insufficientPrivilege) return { success: false, code: "forbidden" };
    if (error.code === PostgresErrorCode.invalidTextRepresentation) return { success: false, code: "notFound" };
    return { success: false, code: "unknown" };
  }

  // Nenhuma linha atualizada: ID inexistente ou RLS bloqueou acesso
  if (!data) return { success: false, code: "notFound" };

  return { success: true }; // Sucesso
}

/* Ativar / Desativar ------------------------------------------------------- */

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
export async function toggleUnitActive(supabase: Client, id: string, active: boolean): Promise<ToggleUnitActiveResult> {
  // Executar atualização no Supabase
  const { data, error } = await supabase.from("school_unit").update({ active }).eq("id", id).eq("marked_for_deletion", false).select("id").maybeSingle();

  // Se houve erro
  if (error) {
    if (error.code === PostgresErrorCode.insufficientPrivilege) return { success: false, code: "forbidden" };
    if (error.code === PostgresErrorCode.invalidTextRepresentation) return { success: false, code: "notFound" };
    return { success: false, code: "unknown" };
  }

  // Nenhuma linha atualizada: ID inexistente ou RLS bloqueou acesso
  if (!data) return { success: false, code: "notFound" };

  return { success: true }; // Sucesso
}
