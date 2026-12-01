"use client";

import { useTranslations } from "next-intl";

/**
 * Hook para traduzir chaves de i18n relativa ao namespace `core`.
 *
 * @returns Função que recebe uma chave de tradução e retorna a tradução correspondente.
 * Se a chave for `undefined`, retorna `undefined`.
 */
export function useTranslateKey() {
  const texts = useTranslations("core");

  return (key?: string) => (key ? texts(key as Parameters<typeof texts>[0]) : undefined);
}
