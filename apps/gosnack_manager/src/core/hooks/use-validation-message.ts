"use client";

import { useTranslations } from "next-intl";

/**
 * Converte um código de validação (como uma mensagem do zod) em uma mensagem
 * traduzida.
 *
 * @param namespace Namespace onde o código é procurado. Se o código não existir
 * ali, usa a mensagem genérica de `core.validation.invalid`.
 */
export function useValidationMessage(namespace: string = "core.validation") {
  const scoped = useTranslations(namespace as never);
  const generic = useTranslations("core.validation");

  return (code?: string): string | undefined => {
    // Se não houver código, retorna undefined
    if (!code) return undefined;

    // Se houver código, tenta traduzir no namespace específico
    return scoped.has(code as never) ? scoped(code as never) : generic("invalid");
  };
}
