import { CollectionErrorCode, CommonErrorCode } from "@/core/supabase/errors/map-postgres-error";
import { Database } from "@/core/supabase/supabase";
import { SupabaseClient } from "@supabase/supabase-js";

/* Supabase Client ---------------------------------------------------------- */
/**
 * Tipo especial de {@link SupabaseClient} com a tipagem do schema do banco de dados.
 */
export type TypedSupabaseClient = SupabaseClient<Database>;

/* API Result --------------------------------------------------------------- */
/**
 * Resultado de uma operação da API:
 * - Sucesso: com dados retornados.
 * - Falha: com o código do erro.
 *
 * @template TData Dados retornados em caso de sucesso.
 * @template TCode Códigos de erro possíveis. Por padrão, {@link CommonErrorCode}.
 */
export type ApiResult<TData extends object = object, TCode extends string = CommonErrorCode> =
  | ({ success: true } & TData) // sucesso
  | { success: false; code: TCode }; // erro

/* Create Record ------------------------------------------------------------ */
/**
 * Resultado de uma operação de criação de registro.
 *
 * @template TData Dados retornados em caso de sucesso. Por padrão, `{ id: string }`.
 * @template TError Códigos de erro específicos da operação. Por padrão, nenhum.
 */
export type CreateRecordResult<TData extends object = { id: string }, TError extends { code: string } = never> =
  | ({ success: true } & TData) // sucesso
  | { success: false; code: CollectionErrorCode } // erros comuns
  | ({ success: false } & TError); // error específicos

/* -------------------------------------------------------------------------- */
/*                                    Read                                    */
/* -------------------------------------------------------------------------- */

/* Count -------------------------------------------------------------------- */
/**
 * Resultado de uma contagem de registros.
 */
export type CountResult = ApiResult<{ count: number }, CollectionErrorCode>;

/* Get Collection ----------------------------------------------------------- */
/**
 * Parâmetros comuns de listagem.
 */
export type ListParams = {
  /** Texto para filtrar pelo nome. */
  search?: string;
  /** Página atual (começa em 1). */
  page?: number;
  /** Quantidade de itens por página. */
  pageSize?: number;
};
/**
 * Resultado de uma obtenção de coleção de registros.
 *
 * @template T Tipo da entidade retornada em lista.
 *
 * `total`: quantidade de registros que atendem ao filtro (além da paginação).
 */
export type GetCollectionResult<T> = ApiResult<{ data: T[]; total: number }, CollectionErrorCode>;
/**
 * Resultado da obtenção de uma coleção de opções de registros para campos de seleção.
 */
export type GetCollectionOptionsResult<T> = ApiResult<{ data: T[] }, CollectionErrorCode>;

/* Get Record --------------------------------------------------------------- */
/**
 * Resultado de uma obtenção de um registro.
 *
 * @template T Tipo da entidade retornada.
 */
export type GetRecordResult<T> = ApiResult<{ data: T }>;

/* -------------------------------------------------------------------------- */
/*                                   Update                                   */
/* -------------------------------------------------------------------------- */

/* Update Record ------------------------------------------------------------ */
/**
 * Resultado de uma operação de atualização de registro.
 *
 * @template TError Códigos de erro específicos da operação.
 */
export type UpdateRecordResult<TError extends { code: string } = never> = ApiResult | ({ success: false } & TError);
