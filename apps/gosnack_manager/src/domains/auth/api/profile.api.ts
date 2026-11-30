import { Database } from "@/core/supabase/supabase";
import { Profile } from "@/domains/auth/types/profile";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Busca o perfil pelo UID do usuário.
 *
 * Retorna `null` se não existir.
 */
export async function getProfileByUid(supabase: SupabaseClient<Database>, uid: string): Promise<Profile | null> {
  // Buscar perfil no banco de dados
  const { data, error } = await supabase
    .from("profile")
    .select("uid, first_name, last_name, email, role") // Colunas
    .eq("uid", uid)
    .maybeSingle(); // Apenas um único objeto (em vez de array)

  // Verificar se houve erro
  if (error) throw error;
  if (!data) return null;

  // Mapear os dados
  return {
    uid: data.uid,
    firstName: data.first_name,
    lastName: data.last_name,
    email: data.email,
    role: data.role,
  };
}
