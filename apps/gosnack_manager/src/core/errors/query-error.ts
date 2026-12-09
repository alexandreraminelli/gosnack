/**
 * Código de erro genérico para operações de query.
 */
export type QueryErrorCode = "forbidden" | "notFound" | "unknown";

/**
 * Erro lançado pelas queries quando a API de domínio devolve falha.
 *
 * A mensagem serve para logs do servidor.
 * O texto exibido ao usuário vem do `error.tsx` da rota.
 */
export class QueryError extends Error {
  constructor(
    /** Nome da query. */
    readonly source: string,
    /** Código de erro. */
    readonly code: QueryErrorCode,
  ) {
    super(`${source} failed: ${code}`);
    this.name = "QueryError";
  }
}
