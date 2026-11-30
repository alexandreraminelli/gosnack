"use client";

import { ROUTES } from "@/core/constants/navigation/routes";
import { toast } from "@/ui/primitives/toast";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";

/**
 * Action que realiza o logout e exibe um toast de feedback.
 */
type LogoutAction = () => Promise<{ error: string | null }>;

/**
 * Handle que realiza o logout e exibe um toast de feedback.
 */
export function useLogoutToast() {
  const texts = useTranslations("core.auth.logout");
  const router = useRouter();

  return (logout: LogoutAction) => {
    const promise = logout().then(({ error }) => {
      // Se houver erro, lançar exceção para que o toast o exiba
      if (error) throw new Error(error);
    });

    return toast
      .promise(promise, {
        loading: texts("loading"),
        success: texts("success"),
        error: texts("error"),
      })
      .then(
        () => router.replace(ROUTES.auth.login), // Redirecionar para a página de login após logout bem-sucedido
      );
  };
}
