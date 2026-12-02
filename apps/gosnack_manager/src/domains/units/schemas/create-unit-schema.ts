import z from "zod";

/**
 * Zod Schema para o formulário de adicionar unidade escolar.
 */
export const createUnitSchema = z.object({
  /** Validação do campo de nome. */
  name: z.string().trim().min(1, "nameRequired").max(50, "nameTooLong"),

  /** Validação do campo de endereço. */
  address: z.string().trim().min(1, "addressRequired"),
});

/**
 * Tipagem para os dados de entrada do formulário de adicionar unidade escolar.
 */
export type CreateUnitInput = z.infer<typeof createUnitSchema>;
