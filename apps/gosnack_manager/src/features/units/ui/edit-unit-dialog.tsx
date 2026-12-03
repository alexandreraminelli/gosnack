"use client";

import { ICONS } from "@/core/constants/icons";
import { SchoolUnit } from "@/domains/units";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/primitives/dialog";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { EditUnitForm } from "./forms/edit-unit-form";
import { Button } from "@/ui/primitives/button";

/**
 * Botão que abre o dialog de edição da unidade.
 */
export function EditUnitDialog({ unit }: { unit: SchoolUnit }) {
  const texts = useTranslations("core.entities.unit.actions.edit");

  // Estado de abertura do dialog
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* Trigger ---------------------------------------------------------- */}
      <DialogTrigger render={<Button variant="outline" />}>
        <HugeiconsIcon icon={ICONS.actions.edit} />
        <span>{texts("label")}</span>
      </DialogTrigger>

      {/* Content ---------------------------------------------------------- */}
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{texts("label")}</DialogTitle>
        </DialogHeader>

        <EditUnitForm unit={unit} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
