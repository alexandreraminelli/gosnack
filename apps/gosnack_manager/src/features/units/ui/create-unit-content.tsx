"use client";

import { useIsMobile } from "@/core/hooks/use-mobile";
import { Button } from "@/ui/primitives/button";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/ui/primitives/drawer";
import { useTranslations } from "next-intl";
import { CreateUnitForm } from "./forms/create-unit-form";
import { useState } from "react";

/**
 * Botão que abre form de criar unidade.
 */
export function CreateUnitButton() {
  const texts = useTranslations("core.entities.unit.actions.add");
  const isMobile = useIsMobile();

  const [open, setOpen] = useState(false);

  // TODO: Criar componente de Drawer/Dialog responsivo
  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle swipeDirection={isMobile ? "down" : "right"}>
      {/* Trigger */}
      <DrawerTrigger render={<Button />}>{texts("label")}</DrawerTrigger>

      {/* Content */}
      <DrawerContent>
        {/* Header */}
        <DrawerHeader>
          <DrawerTitle>{texts("labelFull")}</DrawerTitle>
          <DrawerDescription>{texts("subtitle")}</DrawerDescription>
        </DrawerHeader>

        {/* Form */}
        <div className="px-4 py-8">
          <CreateUnitForm onSuccess={() => setOpen(false)} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
