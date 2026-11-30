import appEnvs from "@/core/config/env";
import { ROUTES } from "@/core/constants/navigation/routes";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Rotas de `/auth` que continuam acessíveis para usuários já autenticados.
 */
const AUTH_ROUTES_OPEN_WHEN_LOGGED_IN: string[] = [ROUTES.auth.confirm, ROUTES.auth.updatePassword];

/**
 * Verifica se o caminho é a rota base ou uma sub-rota dela.
 */
function isPathOrChild(pathname: string, base: string): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}

/**
 * Atualiza a sessão do usuário com base no request recebido. Se o usuário não
 * estiver autenticado e tentar acessar uma rota protegida, ele será
 * redirecionado para a página de login.
 *
 * @param request O objeto NextRequest que contém informações sobre a requisição HTTP.
 * @return O objeto NextResponse que representa a resposta HTTP, podendo ser um redirecionamento ou a continuação da requisição.
 */
export async function updateSession(request: NextRequest): Promise<NextResponse> {
  let supabaseResponse = NextResponse.next({
    request,
  });

  // With Fluid compute, don't put this client in a global environment
  // variable. Always create a new one on each request.
  const supabase = createServerClient(appEnvs.supabase.url, appEnvs.supabase.publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options));
      },
    },
  });

  // ! Do not run code between createServerClient and
  // ! supabase.auth.getClaims(). A simple mistake could make it very hard to debug
  // ! issues with users being randomly logged out.

  // ! IMPORTANT: If you remove getClaims() and you use server-side rendering
  // ! with the Supabase client, your users may be randomly logged out.
  // Obter claims (informações sobre o usuário) da sessão atual do Supabase
  const { data } = await supabase.auth.getClaims();
  // Verificar se o usuário está autenticado
  const isAuthenticated = !!data?.claims;

  const { pathname } = request.nextUrl; // Obter o caminho da URL da requisição

  /** Se é uma rota de autenticação. */
  const isAuthRoute = isPathOrChild(pathname, ROUTES.auth.base);
  /** Se é uma rota de autenticação acessível para usuários autenticados. */
  const isOpenWhenLoggedIn = AUTH_ROUTES_OPEN_WHEN_LOGGED_IN.some((route) => isPathOrChild(pathname, route));

  /** Redireciona para `path`, mantendo os cookies de sessão atualizados. */
  const redirectTo = (path: string) => {
    const url = request.nextUrl.clone(); // Clonar a URL da requisição
    url.pathname = path; // Atualizar o caminho da URL para o destino do redirecionamento
    url.search = ""; // Limpar os parâmetros de pesquisa da URL

    const response = NextResponse.redirect(url); // Criar uma resposta de redirecionamento para a nova URL
    supabaseResponse.cookies.getAll().forEach((cookie) => response.cookies.set(cookie)); // Manter os cookies de sessão atualizados no redirecionamento

    return response;
  };

  // Não autenticado: tudo o que não é /auth/** redireciona para /auth/login
  if (!isAuthenticated && !isAuthRoute) {
    return redirectTo(ROUTES.auth.login);
  }

  // Autenticado: tudo que é rota de autenticação para não autenticados redireciona para /dashboard
  if (isAuthenticated && (pathname === "/" || (isAuthRoute && !isOpenWhenLoggedIn))) {
    return redirectTo(ROUTES.home);
  }

  return supabaseResponse;
}
