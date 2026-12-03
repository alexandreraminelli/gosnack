import { createClient } from "@/core/supabase/server";
import { getUnitById, type SchoolUnit } from "@/domains/units";
import { cache } from "react";

/**
 * Carregar uma unidade pelo ID.
 *
 * @returns A unidade, ou `null` se não existir ou não estiver visível.
 * @throws Em falhas inesperadas, para o `error.tsx` da rota tratar.
 */
export const getUnit = cache(async (unitId: string): Promise<SchoolUnit | null> => {
  const supabase = await createClient();

  // Buscar unidade
  const result = await getUnitById(supabase, unitId);

  if (result.success) {
    return result.unit; // unidade encontrada
  } else {
    // Se não encontrado, retorna null
    if (result.code === "notFound") return null;

    // Outro erro: lançar exceção
    throw new Error(`Falha ao carregar a unidade (${result.code})`);
  }
});
