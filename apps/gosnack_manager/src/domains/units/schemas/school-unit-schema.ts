import z from "zod";

/**
 * Zod Schema para o formulário de adicionar e atualizar uma unidade escolar.
 */
export const unitSchema = z.object({
  /** Validação do campo de nome. */
  name: z.string().trim().min(1, "nameRequired").max(50, "nameTooLong"),

  /** Validação do campo de endereço. */
  address: z.string().trim().min(1, "addressRequired"),
});

/**
 * Tipagem para os dados de entrada do formulário de unidades.
 */
export type UnitInput = z.infer<typeof unitSchema>;

/**
 * Campos do formulário de unidade.
 */
export type UnitField = keyof z.input<typeof unitSchema>;

/**
 * Valores digitados no formulário.
 */
export type UnitFormValues = Record<UnitField, string>;
