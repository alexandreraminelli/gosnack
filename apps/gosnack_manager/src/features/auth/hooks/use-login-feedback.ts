"use client";

import { toast } from "@/ui/primitives/toast";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LoginState } from "../actions/login.action";

/**
 * Hook que exibe o toast de sucesso e redireciona quando o login termina.
 */
export function useLoginFeedback(state: LoginState) {
  const texts = useTranslations("core");
  const router = useRouter();

  useEffect(
    () => {
      // Só executar se estado for sucesso
      if (state.status !== "success") return;

      // Exibir toast de sucesso
      toast.add({
        type: "success",
        title: texts("auth.login.success.title"),
        description: texts("auth.login.success.message"),
      });

      router.push(state.redirectTo);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state],
  );
}
