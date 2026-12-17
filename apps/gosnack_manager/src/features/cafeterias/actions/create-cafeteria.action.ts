"use server";

import { FormState } from "@/core/forms/form-state";
import { CreateCafeteriaField, CreateCafeteriaFormValues } from "@/domains/cafeterias";

/* State -------------------------------------------------------------------- */
/**
 * Estado do cadastro de lanchonetes.
 */
export type CreateCafeteriaState = FormState<
  CreateCafeteriaFormValues, // valores do form
  CreateCafeteriaField, // campos do form
  "createFailed", // códigos de erro
  { cafeteriaId: string; name: string } // valores de sucesso
>;
