import { PostgresErrorCode } from "@/core/supabase/errors/postgres-error-code";
import { PostgrestError } from "@supabase/supabase-js";

/* Types -------------------------------------------------------------------- */

/**
 * Códigos de erro comuns a qualquer operação no banco de dados.
 */
export type CommonErrorCode = "notFound" | "forbidden" | "unknown";

/**
 * Códigos de erro sobre uma coleção (listar, contar, criar), em que `notFound` não faz sentido.
 */
export type CollectionErrorCode = Exclude<CommonErrorCode, "notFound">;

/* Mappers ------------------------------------------------------------------ */

/**
 * Mapper que converte códigos de erro do Postgres ({@link PostgrestError}) para códigos de erro comuns ({@link CommonErrorCode}).
 */
export function mapCommonError(error: PostgrestError): CommonErrorCode {
  switch (error.code) {
    case PostgresErrorCode.insufficientPrivilege:
      return "forbidden"; // Sem permissões, bloqueio do RLS
    case PostgresErrorCode.invalidTextRepresentation:
      return "notFound"; // UUID inválido
    default:
      return "unknown";
  }
}

/**
 * Mapper que converte erros de coleção do Postgres ({@link PostgrestError}) para códigos de erro de coleção ({@link CollectionErrorCode}).
 */
export function mapCollectionError(error: PostgrestError): CollectionErrorCode {
  const code = mapCommonError(error);
  return code === "notFound" ? "unknown" : code;
}

/* Helpers ------------------------------------------------------------------ */

/**
 * Extrai a mensagem de erro do Postgres para identificar qual coluna violou a `unique` constraint.
 */
export function uniqueViolationColumn(error: PostgrestError): string | undefined {
  return /Key \(([^)]+)\)=/
    .exec(error.details ?? "")?.[1]
    ?.split(",")[0]
    ?.trim();
}
