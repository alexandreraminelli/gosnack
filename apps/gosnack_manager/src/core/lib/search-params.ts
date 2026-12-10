import z from "zod";

/**
 * Formato bruto dos `searchParams` do NextJS.
 */
export type RawSearchParams = Record<string, string | string[] | undefined>;

/**
 * Obtém o primeiro valor de um parâmetro de busca, caso seja um array.
 */
function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

/**
 * Converte o parâmetro de busca `page` em um número inteiro seguro.
 */
export function parsePageParam(value: string | string[] | undefined): number {
  const n = Number(first(value));
  return Number.isSafeInteger(n) && n >= 1 ? n : 1;
}

/**
 * Converte o parâmetro de busca `q` em uma string segura, limitando seu
 * tamanho.
 */
export function parseTextParam(value: string | string[] | undefined, maxLength = 100): string | undefined {
  return first(value)?.trim().slice(0, maxLength) || undefined;
}

/**
 * Converte o parâmetro de busca `id` em um UUID seguro.
 */
export function parseUuidParam(value: string | string[] | undefined): string | undefined {
  const parsed = z.uuid().safeParse(first(value));
  return parsed.success ? parsed.data : undefined;
}

/**
 * Parâmetros comuns de listagem:
 * - `?q=`: termo de busca
 * - `?page=`: página atual na paginação
 */
export function parseListParams(params: RawSearchParams) {
  return {
    search: parseTextParam(params.q),
    page: parsePageParam(params.page),
  };
}
