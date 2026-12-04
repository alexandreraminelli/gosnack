"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { createClient } from "@/core/supabase/server";
import { toggleUnitActive } from "@/domains/units";
import { revalidatePath } from "next/cache";

/* States ------------------------------------------------------------------- */
/**
 * Estado de alternância do estado ativo de uma unidade escolar.
 */
export type ToggleUnitActiveState =
  | { status: "idle" } // Inicial
  | { status: "success"; active: boolean }
  | { status: "error"; active: boolean; code: "notFound" | "forbidden" | "unknown" };

/* Action ----------------------------------------------------------------- */
/**
 * Server Action para alternar o estado ativo de uma unidade escolar.
 *
 * @param unitId ID da unidade escolar a ser editada.
 * @param _prev Estado anterior da edição.
 * @param active Novo estado da unidade (true = ativar, false = desativar).
 */
export async function toggleUnitActiveAction(unitId: string, _prev: ToggleUnitActiveState, active: boolean): Promise<ToggleUnitActiveState> {
  // Chamar API do Supabase
  const supabase = await createClient();
  const result = await toggleUnitActive(supabase, unitId, active);

  // Verificar se houve erro
  if (!result.success) {
    return { status: "error", active, code: result.code };
  }

  // Revalidar cache do Next.js da lista e página de unidades
  revalidatePath(ROUTES.units.list);
  revalidatePath(ROUTES.units.details(unitId));
  // Retornar sucesso
  return { status: "success", active };
}
