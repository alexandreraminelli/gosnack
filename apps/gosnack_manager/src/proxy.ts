import { type NextRequest } from "next/server";

import { updateSession } from "@/core/supabase/session";

/**
 * Proxy que atualiza a sessão do usuário com base no request recebido.
 *
 * Redireciona o usuário de acordo com seu estado de autenticação:
 * - Usuários não autenticados que tentam acessar rotas protegidas são redirecionados para a página de login.
 * - Usuários autenticados que tentam acessar rotas de autenticação para não autenticados são redirecionados para a página inicial.
 */
export async function proxy(request: NextRequest) {
  return await updateSession(request);
}

/**
 * Configuração do proxy para Next.js.
 */
export const config = {
  /**
   * Matcher que define quais rotas o proxy deve ser aplicado.
   */
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images - .svg, .png, .jpg, .jpeg, .gif, .webp
     * Feel free to modify this pattern to include more paths.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
