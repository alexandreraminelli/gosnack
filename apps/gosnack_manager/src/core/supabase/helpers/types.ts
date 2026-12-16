import { CollectionErrorCode, CommonErrorCode } from "@/core/supabase/errors/map-postgres-error";
import { Database } from "@/core/supabase/supabase";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Tipo especial de {@link SupabaseClient} com a tipagem do schema do banco de dados.
 */
export type TypedSupabaseClient = SupabaseClient<Database>;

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

/* Read --------------------------------------------------------------------- */

/**
 * Resultado de uma contagem de registros.
 */
export type CountResult = ApiResult<{ count: number }, CollectionErrorCode>;
