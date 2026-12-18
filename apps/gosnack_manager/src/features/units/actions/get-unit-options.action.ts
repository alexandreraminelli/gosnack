"use server";

import { createClient } from "@/core/supabase/server";
import type { ComboBoxOption } from "@/ui/shared/form/combobox-field";
import { getUnitOptions } from "@/domains/units";

/* Types -------------------------------------------------------------------- */
/**
 * Resultado da query {@link getUnitOptionsAction}
 */
type UnitOptionsResult = { success: true; options: ComboBoxOption[] } | { success: false };

/* Query -------------------------------------------------------------------- */
/**
 * Query que lista as opções de unidades escolares para campos de seleção.
 *
 * @param onlyActive
 */
export async function getUnitOptionsAction(onlyActive = false): Promise<UnitOptionsResult> {
  // Executar consulta na API
  const supabase = await createClient();
  const result = await getUnitOptions(supabase, { onlyActive });

  // Se houve erro
  if (!result.success) return { success: false };

  // Sucesso
  return { success: true, options: result.data.map((unit) => ({ value: unit.id, label: unit.name })) };
}
