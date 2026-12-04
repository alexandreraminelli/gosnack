import { Database } from "@/core/supabase/supabase";
import { SupabaseClient } from "@supabase/supabase-js";

/* SupabaseClient ----------------------------------------------------------- */
type Client = SupabaseClient<Database>;

/* Bucket Config ------------------------------------------------------------ */

export const UNIT_IMAGES_BUCKET = "unit-images";
export const UNIT_IMAGE_MAX_BYTES = 2 * 1024 * 1024;
const EXTENSIONS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" } as const;
export const UNIT_IMAGE_TYPES = Object.keys(EXTENSIONS);

/** Pattern para validar o caminho da imagem da unidade. */
const IMAGE_PATH_PATTERN = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp)$/;

/* Result ------------------------------------------------------------------- */

/**
 * Tipagem do resultado da operação de upload de imagem da unidade.
 */
export type UploadUnitImageResult =
  | { success: true; path: string } // sucesso
  | { success: false; code: "invalidType" | "tooLarge" | "forbidden" | "unknown" }; // falha

/* Functions ---------------------------------------------------------------- */

/**
 * Confere se o caminho tem o formato gerado pelo upload e pertence à unidade.
 */
export function isUnitImagePath(unitId: string, path: string): boolean {
  return path.startsWith(`${unitId}/`) && IMAGE_PATH_PATTERN.test(path);
}

/**
 * URL pública de um arquivo do bucket.
 */
export function getUnitImageUrl(supabase: Client, path: string): string {
  return supabase.storage.from(UNIT_IMAGES_BUCKET).getPublicUrl(path).data.publicUrl;
}

/**
 * Extrair o caminho do arquivo a partir da URL pública.
 * Retorna `null` se a URL não pertencer ao bucket.
 */
export function getUnitImagePath(url: string | null): string | null {
  if (!url) return null;
  const marker = `/${UNIT_IMAGES_BUCKET}/`;
  const index = url.indexOf(marker);
  return index === -1 ? null : url.slice(index + marker.length);
}

/* Upload ------------------------------------------------------------------- */

/**
 * Envia a imagem para o bucket.
 */
export async function uploadUnitImage(supabase: Client, unitId: string, file: File): Promise<UploadUnitImageResult> {
  // Verificar tipo do arquivo
  if (!(file.type in EXTENSIONS)) return { success: false, code: "invalidType" };
  // Verificar tamanho do arquivo
  if (file.size > UNIT_IMAGE_MAX_BYTES) return { success: false, code: "tooLarge" };

  // Gerar caminho do arquivo
  const extension = EXTENSIONS[file.type as keyof typeof EXTENSIONS];
  const path = `${unitId}/${crypto.randomUUID()}.${extension}`;

  // Realizar upload no Supabase Storage
  const { error } = await supabase.storage.from(UNIT_IMAGES_BUCKET).upload(
    path, // caminho do arquivo
    file, // objeto do arquivo
    {
      contentType: file.type, // tipo do arquivo
      cacheControl: "31536000", // duração do cache: 1 ano
    },
  );

  // Verificar se houve erro
  if (error)
    return {
      success: false,
      // Verificar se o erro é do RLS
      code: /row-level security|unauthorized/i.test(error.message) ? "forbidden" : "unknown",
    };

  // Sucesso
  return { success: true, path };
}

/* Delete ------------------------------------------------------------------- */

/**
 * Remove um arquivo do bucket.
 */
export async function deleteUnitImage(supabase: Client, path: string) {
  await supabase.storage.from(UNIT_IMAGES_BUCKET).remove([path]);
}
