/**
 * Erros de validação por campo retornados pelo zod schema.
 * Mesmo formato de `z.flattenError().fieldErrors`.
 *
 * @param TField Tipo de campo do formulário. Por padrão, é `string`.
 */
export type FieldErrors<TField extends string = string> = Partial<Record<TField, string[]>>;

/**
 * Estado padrão retornado pelas Server Actions do formulário.
 *
 * @param TValues Tipo do objeto que contém os valores do formulário. Por padrão, é `Record<string, string>`.
 * @param TField Tipo de campo do formulário. Por padrão, é `string`.
 * @param TCode Tipo do código de erro retornado pela Server Action. Por padrão, é `string`.
 * @returns Um objeto que representa o estado do formulário, incluindo status, valores, erros de campo e código de erro.
 *
 * Estados disponíveis:
 * - `idle`: Estado inicial do formulário, sem nenhuma ação realizada.
 * - `invalid`: Estado em que o formulário possui erros de validação, com os erros de campo disponíveis.
 * - `error`: Estado em que ocorreu um erro na Server Action, com o código de erro disponível.
 * - `success`: Estado em que a Server Action foi concluída com sucesso, com os valores do formulário disponíveis.
 */
export type FormState<TValues = Record<string, string>, TField extends string = string, TCode extends string = string> =
  | { status: "idle" } // Estado inicial
  | { status: "invalid"; fieldErrors: FieldErrors<TField>; values?: TValues } // Erros de validação
  | { status: "error"; code: TCode; values?: TValues } // Erro na Server Action
  | { status: "success"; redirectTo?: string }; // Sucesso na Server Action

/**
 * Extrai o estado de um `status` específico.
 *
 * @param S Tipo do estado do formulário.
 * @param K Tipo do status a ser extraído.
 * @returns O estado do formulário correspondente ao status especificado.
 */
export type FormStateOf<S extends { status: string }, K extends S["status"]> = Extract<S, { status: K }>;
