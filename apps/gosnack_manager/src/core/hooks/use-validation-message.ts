"use client";

import { useTranslations } from "next-intl";

type ValidationCode = string | readonly string[];

/**
 * Converte um código de validação (como uma mensagem do zod) em uma mensagem
 * traduzida.
 *
 * @param namespace Namespace da mensagem de validação. Ex.: `core.entities.unit.validation`.
 *
 * @returns Mensagem traduzida, ou `undefined` se não houver código.
 */
export function useValidationMessage(namespace: ValidationCode = "core.validation") {
  const scoped = useTranslations(namespace as never);
  const generic = useTranslations("core.validation");

  return (codes?: ValidationCode): string | undefined => {
    // Obter string do array
    const code = typeof codes === "string" ? codes : codes?.at(0);

    if (!code) return undefined; // Sem código: retorna undefined

    // Retornar mensagem traduzida
    return scoped.has(code as never) ? scoped(code as never) : generic("invalid");
  };
}
