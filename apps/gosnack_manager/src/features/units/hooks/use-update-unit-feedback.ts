"use client";

import { useTranslations } from "next-intl";
import { UpdateUnitState } from "../actions/update-unit.action";
import { useEffect } from "react";
import { toast } from "@/ui/primitives/toast";

/**
 * Hook que exibe o toast sobre a atualização da unidade e avisa o chamador.
 */
export function useUpdateUnitFeedback(state: UpdateUnitState, onSuccess?: () => void) {
  const texts = useTranslations("core");

  useEffect(
    () => {
      if (state.status === "success") {
        // Sucesso
        toast.add({
          type: "success",
          title: texts("entities.unit.actions.edit.success.title"),
          description: texts("entities.unit.actions.edit.success.message"),
        });
        onSuccess?.();
        return;
      } else if (state.status === "error") {
        // Erro
        toast.add({
          type: "error",
          title: texts("entities.unit.actions.edit.error.title"),
          description: texts("entities.unit.actions.edit.error.message"),
        });
        return;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [state],
  );
}
