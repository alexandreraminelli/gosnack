import { createClient } from "@/core/supabase/server";
import { getProfileByUid, Profile } from "@/domains/auth";
import { cache } from "react";
import { connection } from "next/server";

/**
 * Obter o perfil do usuário autenticado.
 *
 * Retorna `null` se não houver sessão ou perfil.
 */
export const getCurrentProfile = cache(async (): Promise<Profile | null> => {
  await connection(); // Garantir que a conexão esteja ativa

  const supabase = await createClient();

  // Obter sessão atual
  const { data } = await supabase.auth.getClaims();
  const uid = data?.claims.sub; // Obter UID

  // Verificar se há UID
  if (!uid) return null;

  // Buscar perfil no banco de dados
  return getProfileByUid(supabase, uid);
});
