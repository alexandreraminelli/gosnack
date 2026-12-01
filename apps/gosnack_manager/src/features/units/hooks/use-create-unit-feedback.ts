"use client";

import { useTranslations } from "next-intl";
import { CreateUnitState } from "../actions/create-unit.action";
import { useRouter } from "next/navigation";
import { toast } from "@/ui/primitives/toast";
import { ROUTES } from "@/core/constants/navigation/routes";
import { useEffect } from "react";

/***
 * Exibe o toast de sucesso, com link para a unidade criada, quando o
 * cadastro de unidade é bem sucedido.
 */
export function useCreateUnitFeedback(state: CreateUnitState) {
  const texts = useTranslations("core");
  const router = useRouter();

  useEffect(() => {
    if (state.status !== "success") return;

    toast.add({
      type: "success",
      title: texts("entities.unit.actions.add.success"),
      description: state.name,
      // Botão de Ver Unidade
      actionProps: {
        children: texts("entities.unit.actions.view.label"),
        onClick: () => router.push(ROUTES.units.details(state.unitId)),
      },
    });
  }, [router, state, texts]);
}
