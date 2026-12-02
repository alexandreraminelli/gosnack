import { createClient } from "@/core/supabase/server";
import { getUnits as fetchUnits, SchoolUnit, type GetUnitsParams } from "@/domains/units";

/**
 * Resultados da consulta de unidades escolares.
 */
type GetUnitsResult = {
  units: SchoolUnit[];
  total: number;
};

/**
 * Lista as unidades escolares.
 */
export async function getUnits(params: GetUnitsParams = {}): Promise<GetUnitsResult> {
  const supabase = await createClient();
  // Executar consulta na API
  const result = await fetchUnits(supabase, params);

  // Verificar se houve erro
  if (!result.success) {
    throw new Error("core.entities.units.list.error.title");
  }
  // Sucesso: retornar unidades e lista
  return { units: result.units, total: result.total };
}
