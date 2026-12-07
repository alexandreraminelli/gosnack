"use client";

import { useTranslations } from "next-intl";

type ValidationCode = string | readonly string[] | undefined;

/**
 * Converte um código de validação (como uma mensagem do zod) em uma mensagem
 * traduzida.
 *
 * @param code Código de validação.
 *
 * @returns Mensagem traduzida, ou `undefined` se não houver código.
 */
export function useValidationMessage(code: ValidationCode): string | undefined {
  const scoped = useTranslations("core.validation");
  const generic = useTranslations("core.validation");

  // Obter código do array
  const namespace = typeof code === "string" ? code : code?.at(0);

  if (!namespace) return undefined;

  // Obter função de tradução
  return scoped.has(namespace as never) ? scoped(namespace as never) : generic("invalid");
}
