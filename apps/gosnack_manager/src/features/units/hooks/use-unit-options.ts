"use client";

import type { ComboBoxOption } from "@/ui/shared/form/combobox-field";
import { useEffect, useState } from "react";
import { getUnitOptionsAction } from "../actions/get-unit-options.action";

/* Types -------------------------------------------------------------------- */
/**
 * Estados de carregamento das opções de unidades escolares.
 */
type UnitOptionsState =
  | { status: "loading" } // carregando
  | { status: "error" } // erro
  | { status: "success"; options: ComboBoxOption[] };

/* Hook --------------------------------------------------------------------- */
/**
 * Hook que carrega as unidades para campos de seleção.
 */
export function useUnitOptions({ onlyActive = false }: { onlyActive?: boolean } = {}): UnitOptionsState {
  // Estado do hook
  const [state, setState] = useState<UnitOptionsState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false; // Ignorar resposta se o componente for desmontado

    getUnitOptionsAction(onlyActive)
      // Atualizar estado com o resultado da query
      .then((result) => !cancelled && setState(result.success ? { status: "success", options: result.options } : { status: "error" }))
      // Se houver erro, atualizar estado para erro
      .catch(() => !cancelled && setState({ status: "error" }));

    return () => {
      cancelled = true; // Ignorar resposta se o componente for desmontado
    };
  }, [onlyActive]);

  return state; // Retornar estado do hook
}
