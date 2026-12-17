import z from "zod";

/* Base --------------------------------------------------------------------- */
/**
 * Zod Schema para o formulário de adicionar e atualizar uma lanchonete.
 */
const cafeteriaSchema = z.object({
  /** Validação do campo de nome. */
  name: z.string().trim().min(1, "nameRequired").max(50, "nameTooLong"),

  /** Validação do campo de localização. */
  location: z.string().trim().optional(),
});

/* Create ------------------------------------------------------------------- */

/**
 * Schema para formulário de cadastro de lanchonetes.
 */
export const createCafeteriaSchema = cafeteriaSchema.extend({
  /** Validação do campo de unidade. */
  school_unit_id: z.uuid(),
});

/**
 * Dados de entrada do formulário de cadastro de lanchonetes.
 */
export type CreateCafeteriaInput = z.infer<typeof createCafeteriaSchema>;

/**
 * Campos do formulário de cadastro de lanchonetes.
 */
export type CreateCafeteriaField = keyof z.input<typeof createCafeteriaSchema>;

/**
 * Valores digitados no formulário de cadastro de lanchonetes.
 */
export type CreateCafeteriaFormValues = Record<CreateCafeteriaField, string>;

/* Update ------------------------------------------------------------------- */
/**
 * Schema para formulário de edição de lanchonetes.
 */
export const editCafeteriaSchema = cafeteriaSchema;

/**
 * Dados de entrada do formulário de edição de lanchonetes.
 */
export type EditCafeteriaInput = z.infer<typeof editCafeteriaSchema>;

/**
 * Campos do formulário de edição de lanchonetes.
 */
export type EditCafeteriaField = keyof z.input<typeof editCafeteriaSchema>;

/**
 * Valores digitados no formulário de edição de lanchonetes.
 */
export type EditCafeteriaFormValues = Record<EditCafeteriaField, string>;
