"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

/* Type --------------------------------------------------------------------- */
/**
 * Tipagem do valor do contexto do {@link BreadcrumbProvider}.
 */
type BreadcrumbContextValue = {
  labels: Record<string, string>;
  setLabel: (path: string, label: string) => void;
  clearLabel: (path: string) => void;
};

/* Context ------------------------------------------------------------------ */
/**
 * Contexto do breadcrumb.
 */
const BreadcrumbContext = createContext<BreadcrumbContextValue | null>(null);

/* Provider ----------------------------------------------------------------- */
/**
 * Provedor que armazena os labels de segmentos dinâmicos do breadcrumb.
 */
export function BreadcrumbProvider({ children }: { children: React.ReactNode }) {
  // Estado dos labels
  const [labels, setLabels] = useState<Record<string, string>>({});

  // Função para atualizar o label de um segmento
  const setLabel = useCallback((path: string, label: string) => {
    setLabels((prev) => (prev[path] === label ? prev : { ...prev, [path]: label }));
  }, []);

  // Função para limpar o label de um segmento
  const clearLabel = useCallback((path: string) => {
    setLabels((prev) => {
      if (!(path in prev)) return prev;
      const { [path]: _removed, ...rest } = prev;
      return rest;
    });
  }, []);

  // Valor do contexto
  const value = useMemo(() => ({ labels, setLabel, clearLabel }), [labels, setLabel, clearLabel]);

  // Renderizar o provedor
  return <BreadcrumbContext.Provider value={value}>{children}</BreadcrumbContext.Provider>;
}

/* Hook --------------------------------------------------------------------- */

/**
 * Hook para acessar o contexto do breadcrumb {@link BreadcrumbProvider}.
 */
export function useBreadcrumb() {
  // Verificar se o contexto está disponível
  const context = useContext(BreadcrumbContext);
  if (!context) throw new Error("useBreadcrumb() must be used within a <BreadcrumbProvider>.");
  
  return context;
}
