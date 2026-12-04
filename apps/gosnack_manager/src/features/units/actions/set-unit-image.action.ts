"use server";

import { ROUTES } from "@/core/constants/navigation/routes";
import { createClient } from "@/core/supabase/server";
import { deleteUnitImage, getUnitById, getUnitImagePath, getUnitImageUrl, isUnitImagePath, updateUnit } from "@/domains/units";
import { revalidatePath } from "next/cache";

/* Types -------------------------------------------------------------------- */

/**
 * Resultado da action de definir imagem de uma unidade.
 */
export type SetUnitImageResult =
  | { success: true } // sucesso
  | { success: false; code: "invalidPath" | "notFound" | "forbidden" | "updateFailed" };

/* Action ------------------------------------------------------------------- */

/**
 * Define a imagem de uma unidade, após o arquivo ter sido enviado para o
 * Supabase Storage. Remove a imagem anterior, caso exista.
 *
 * @param unitId ID da unidade.
 * @param path Caminho do arquivo no bucket (`<unitId>/<uuid>.<ext>`).
 */
export async function setUnitImageAction(unitId: string, path: string): Promise<SetUnitImageResult> {
  // Validar caminho do arquivo
  if (!isUnitImagePath(unitId, path)) return { success: false, code: "invalidPath" };

  const supabase = await createClient();

  // Obter unidade
  const current = await getUnitById(supabase, unitId);
  if (!current.success) return { success: false, code: current.code === "unknown" ? "updateFailed" : current.code };

  // Executar atualização da unidade
  const result = await updateUnit(supabase, unitId, { image_url: getUnitImageUrl(supabase, path) });
  // Verificar se houve erro
  if (!result.success) return { success: false, code: result.code === "notFound" || result.code === "forbidden" ? result.code : "updateFailed" };

  // Remover imagem anterior, caso exista
  const previousPath = getUnitImagePath(current.unit.image_url);
  if (previousPath) await deleteUnitImage(supabase, previousPath);

  // Revalidar rotas no Next.js
  revalidatePath(ROUTES.units.list);
  revalidatePath(ROUTES.units.details(unitId));
  // Retornar sucesso
  return { success: true };
}
