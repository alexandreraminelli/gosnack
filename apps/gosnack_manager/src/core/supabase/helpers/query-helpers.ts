/**
 * Calcula o intervalo do `.range()`, garantindo página >= 1 e tamanho limitado.
 */
export function getPageRange(page = 1, pageSize = 10, maxPageSize = 100) {
  const size = Math.min(Math.max(Math.trunc(pageSize), 1), maxPageSize); // Garantir tamanho válido
  const from = (Math.max(Math.trunc(page), 1) - 1) * size; // Garantir página >= 1
  return { from, to: from + size - 1 };
}

/**
 * Escapa `%`, `_` e `\` para o texto digitado não virar curinga de pesquisa no `ilike()`.
 */
export function escapeLike(value: string) {
  return value.replace(/[\\%_]/g, "\\$&");
}
