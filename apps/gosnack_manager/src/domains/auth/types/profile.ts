import { UserRole } from "@/domains/auth/types/user-role";

/**
 * Perfil do usuário logado.
 */
export interface Profile {
  /**
   * User ID do usuário no Supabase Auth.
   */
  uid: string;

  /**
   * Nome do usuário.
   */
  firstName: string;

  /**
   * Sobrenome do usuário.
   */
  lastName: string | null;

  /**
   * E-mail do usuário.
   */
  email: string;

  /**
   * Papel do usuário.
   */
  role: UserRole;

  /**
   * URL do avatar do usuário.
   */
  avatarUrl?: string;
}
