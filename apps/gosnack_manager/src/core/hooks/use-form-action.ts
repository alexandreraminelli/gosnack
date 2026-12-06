"use client";

import { FormState, FormStateOf } from "@/core/forms/form-state";
import { useActionState, useEffect, useRef } from "react";

/**
 * Opções para o hook {@link useFormAction}.
 *
 * @template S Tipo do estado do formulário.
 */

interface UseFormActionOptions<S extends FormState> {
  /** Executado uma vez a cada novo estado de sucesso. */
  onSuccess?: (state: FormStateOf<S, "success">) => void;

  /** Executado uma vez a cada novo estado de erro geral. */
  onError?: (state: FormStateOf<S, "error">) => void;
}

/* -------------------------------------------------------------------------- */

/**
 * Encapsula `useActionState` e extrai os dados que os formulários sempre
 * precisam (erros por campo, valores digitados, código de erro), além de
 * disparar efeitos colaterais (toast, redirect) fora do reducer.
 *
 * @template S Tipo do estado do formulário.
 * @param action Função que executa a Server Action do formulário.
 * @param initialState Estado inicial do formulário.
 * @param options Opções para o hook.
 */
export function useFormAction<S extends FormState>(
  /**
   * @param prevState Estado anterior do formulário.
   * @param formData Dados do formulário enviados pelo usuário.
   */
  action: (prevState: Awaited<S>, formData: FormData) => S | Promise<S>,
  initialState: Awaited<S>,
  options: UseFormActionOptions<S> = {},
) {
  const [state, formAction, isPending] = useActionState<S, FormData>(action, initialState);

  /* Guardar callbacks em ref para evitar re-executar o efeito quando o form 
  recria as funções */
  const callbacks = useRef(options);
  useEffect(() => {
    callbacks.current = options;
  });

  /* `state` é um objeto novo a cada submissão, então o efeito roda uma vez por
  resultado */
  useEffect(() => {
    if (state.status === "success") callbacks.current.onSuccess?.(state as FormStateOf<S, "success">);
    if (state.status === "error") callbacks.current.onError?.(state as FormStateOf<S, "error">);
  }, [state]);

  return {
    state, // Estado do formulário
    action: formAction, // Função que dispara a Server Action
    isPending, // Estado de carregamento

    // Erros de validação por campo:
    fieldErrors: state.status === "invalid" ? (state.fieldErrors as FormStateOf<S, "invalid">["fieldErrors"]) : undefined,

    // Códigos de erro
    errorCode: state.status === "error" ? (state.code as FormStateOf<S, "error">["code"]) : undefined,

    // Valores inseridos pelo usuário
    values: "values" in state ? (state.values as FormStateOf<S, "idle">["values"]) : undefined,
  };
}
