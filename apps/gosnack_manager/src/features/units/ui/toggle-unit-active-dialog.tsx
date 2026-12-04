import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "@/ui/primitives/alert-dialog";
import { Button } from "@/ui/primitives/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";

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

  return (
    <AlertDialog>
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
          <AlertDialogAction variant={unit.active ? "destructive" : "default"}>{actionTexts("label")}</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
