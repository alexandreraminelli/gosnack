/**
 * Utilitário para criar a string de seleção de colunas com base numa lista de colunas.
 *
 * @param columns Lista de nomes de colunas.
 *
 * @returns String com os nomes das colunas separado por vírgulas.
 */
export function formatSelectColumns(columns: string[]): string {
  return columns.join(", ");
}
