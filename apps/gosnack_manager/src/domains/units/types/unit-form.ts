/**
 * Tipagem dos valores do formulário de unidade escolar.
 */
export type UnitFormValues = { name: string; address: string };

/**
 * Tipagem dos campos do formulário de unidade escolar.
 */
export type UnitFormField = keyof UnitFormValues;
