import { CollectionErrorCode, CommonErrorCode, mapCommonError } from "@/core/supabase/errors/map-postgres-error";
import { PostgresErrorCode } from "@/core/supabase/errors/postgres-error-code";
import { escapeLike, getPageRange } from "@/core/supabase/helpers/query-helpers";
import { TypedSupabaseClient } from "@/core/supabase/helpers/types";
import { CafeteriaInsert, CafeteriaWithUnitName } from "@/domains/cafeterias/types/cafeteria";

/* -------------------------------------------------------------------------- */
/*                                   Create                                   */
/* -------------------------------------------------------------------------- */

/**
 * Tipagem do resultado da operação de criação de lanchonete.
 */
export type CreateCafeteriaResult =
  | { success: true; id: string; name: string } // sucesso
  | { success: false; code: "duplicate" | "unitNotFound" | CommonErrorCode }; // erro
/**
 * Cria uma nova lanchonete no banco de dados.
 */
export async function createCafeteria(supabase: TypedSupabaseClient, input: CafeteriaInsert): Promise<CreateCafeteriaResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("cafeteria").insert(input).select("id, name").single();

  // Se houver erro
  if (error) {
    switch (error.code) {
      // Nome duplicado para a mesma unidade:
      case PostgresErrorCode.uniqueViolation:
        return { success: false, code: "duplicate" };
      // Unidade não encontrada:
      case PostgresErrorCode.foreignKeyViolation:
        return { success: false, code: "unitNotFound" };
      // Outros erros:
      default:
        return { success: false, code: mapCommonError(error) };
    }
  }
  return { success: true, id: data.id, name: data.name }; // sucesso
}

/* -------------------------------------------------------------------------- */
/*                                    Read                                    */
/* -------------------------------------------------------------------------- */

/* Count -------------------------------------------------------------------- */
/**
 * Resultado da função {@link countCafeterias}.
 */
export type CountUnitsResult =
  | { success: true; count: number } // sucesso
  | { success: false; code: CollectionErrorCode }; // erro

/* Get All ------------------------------------------------------------------ */
/**
 * Parâmetros para a operação de busca de lanchonetes {@link getCafeterias}.
 */
export type GetCafeteriasParams = {
  /** Texto para filtrar pelo nome. */
  search?: string;
  /** Filtro de unidade. */
  unitId?: string;

  /** Página atual. */
  page?: number;
  pageSize?: number;
};
/**
 * Resultado da operação de busca de lanchonetes {@link getCafeterias}.
 */
export type GetCafeteriasResult =
  | { success: true; cafeterias: CafeteriaWithUnitName[]; total: number } // sucesso
  | { success: false; code: "forbidden" | "unknown" }; // erro
/**
 * Busca lanchonetes no banco de dados.
 */
export async function getCafeterias(supabase: TypedSupabaseClient, { search, unitId, page, pageSize }: GetCafeteriasParams = {}): Promise<GetCafeteriasResult> {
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
      code: mapCommonError(error) === "forbidden" ? "forbidden" : "unknown",
    };
  return { success: true, cafeterias: data ?? [], total: count ?? 0 }; // Sucesso
}

/* -------------------------------------------------------------------------- */
/*                                   Update                                   */
/* -------------------------------------------------------------------------- */
