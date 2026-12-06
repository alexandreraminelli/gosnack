/**
 * Códigos de erro do PostgreSQL.
 *
 * @see https://www.postgresql.org/docs/current/errcodes-appendix.html
 */
export const PostgresErrorCode = {
  /** Privilégios insuficientes. Tentativa de acessar recurso sem permissão na RLS. */
  insufficientPrivilege: "42501",
  /** Representação textual inválida. Exemplo: UUID inválido. */
  invalidTextRepresentation: "22P02",
  /** Violação de Chave Única. Tentativa de inserir dado duplicado. */
  uniqueViolation: "23505",
} as const;
