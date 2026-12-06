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
 * @template TValues Tipo do objeto que contém os valores do formulário. Por padrão, é `Record<string, string>`.
 * @template TField Tipo de campo do formulário. Por padrão, é `string`.
 * @template TErrorCode Tipo do código de erro retornado pela Server Action. Por padrão, é `string`.
 * @template TSuccess Tipo do objeto que contém os valores retornados pela Server Action em caso de sucesso.
 *
 * Estados disponíveis:
 * - `idle`: Estado inicial do formulário, sem nenhuma ação realizada.
 * - `invalid`: Estado em que o formulário possui erros de validação, com os erros de campo disponíveis.
 * - `error`: Estado em que ocorreu um erro na Server Action, com o código de erro disponível.
 * - `success`: Estado em que a Server Action foi concluída com sucesso, com os valores do formulário disponíveis.
 */
export type FormState<
  TValues = Record<string, string>, // valores do form
  TField extends string = string, // campos do form
  TErrorCode extends string = string, // códigos de erro
  TSuccess extends object = { redirectTo?: string }, // valores de sucesso
> =
  | { status: "idle"; values?: TValues } // Estado inicial
  | { status: "invalid"; fieldErrors: FieldErrors<TField>; values?: TValues } // Erros de validação
  | { status: "error"; code: TErrorCode; values?: TValues } // Erro na Server Action
  | ({ status: "success" } & TSuccess); // Sucesso na Server Action

/**
 * Extrai o estado de um `status` específico.
 *
 * @template S Tipo do estado do formulário.
 * @template K Tipo do status a ser extraído.
 */
export type FormStateOf<S extends { status: string }, K extends S["status"]> = Extract<S, { status: K }>;
