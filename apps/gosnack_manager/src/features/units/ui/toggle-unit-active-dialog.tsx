"use client";

import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "@/ui/primitives/alert-dialog";
import { Button } from "@/ui/primitives/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toggleUnitActiveAction, ToggleUnitActiveState } from "../actions/toggle-unit-active.action";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ToggleUnitActiveDialog}.
 */
interface ToggleUnitActiveDialogProps {
  unit: SchoolUnit;
}

/* Component ---------------------------------------------------------------- */
/**
 * Alert Dialog para alternar o estado ativo de uma unidade escolar.
 */
export function ToggleUnitActiveDialog({ unit }: ToggleUnitActiveDialogProps) {
  const commonTexts = useTranslations("core.actions");
  const actionTexts = useTranslations(`core.entities.unit.actions.toggleActive.${unit.active ? "disable" : "enable"}`);

  // Estado do Dialog
  const [open, setOpen] = useState(false);
  // Estado da Action
  const [state, setState] = useState<ToggleUnitActiveState>({ status: "idle" });
  const [isPending, setIsPending] = useState(false);

  /**
   * Handle para alternar o estado ativo da unidade escolar.
   */
  async function handleConfirm() {
    setIsPending(true); // indicar início do carregamento

    try {
      const result = await toggleUnitActiveAction(unit.id, state, !unit.active);
      setState(result);

      // Fechar Dialog após sucesso
      if (result.status === "success") setOpen(false);
    } finally {
      setIsPending(false); // indicar fim do carregamento
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      {/* Trigger -----------------------------------------------------------*/}
      <AlertDialogTrigger render={<Button variant={unit.active ? "destructive" : "default"} />}>{actionTexts("label")}</AlertDialogTrigger>

      {/* Content -----------------------------------------------------------*/}
      <AlertDialogContent>
        <AlertDialogHeader>
          {/* Ícone */}
          <AlertDialogMedia>
            <HugeiconsIcon icon={ICONS.entities.unit} />
          </AlertDialogMedia>
          {/* Título */}
          <AlertDialogTitle>{actionTexts("title", { unitName: unit.name })}</AlertDialogTitle>
          {/* Descrição */}
          <AlertDialogDescription>{actionTexts("description")}</AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          {/* Botão Cancelar */}
          <AlertDialogCancel>{commonTexts("cancel")}</AlertDialogCancel>
          {/* Botão Confirmar */}
          <AlertDialogAction
            variant={unit.active ? "destructive" : "default"}
            // Action:
            disabled={isPending}
            onClick={handleConfirm}
          >
            {actionTexts("label")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
