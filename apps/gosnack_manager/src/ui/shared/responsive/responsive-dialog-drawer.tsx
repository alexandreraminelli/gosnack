"use client";

import { useIsMobile } from "@/core/hooks/use-mobile";
import { Button } from "@/ui/primitives/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/primitives/dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/ui/primitives/drawer";
import { useState } from "react";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ResponsiveDialogDrawer}.
 */
interface ResponsiveDialogDrawerProps {
  /** Trigger visível que abre o drawer/dialog. */
  trigger: {
    /** Elemento que o trigger renderiza. Por padrão, `<Button />`. */
    render?: React.ReactElement;
    /** Conteúdo do trigger. */
    label: React.ReactNode;
  };

  /** Título no cabeçalho do drawer/dialog. */
  title: string;
  /** Descrição no cabeçalho do drawer/dialog. */
  description?: string;

  /**
   * Conteúdo do overlay.
   * Pode ser uma função para receber `close`, útil para fechar quando um form for salvo.
   */
  children: React.ReactNode | ((helpers: { close: () => void }) => React.ReactNode);
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente responsivo que renderiza um `Dialog` em telas grandes e um `Drawer`
 * em telas pequenas.
 *
 * @see https://ui.shadcn.com/docs/components/base/drawer#responsive
 */
export function ResponsiveDialogDrawer({ trigger, title, description, children }: ResponsiveDialogDrawerProps) {
  const isMobile = useIsMobile(); // Hook de Media Query

  const [open, setOpen] = useState(false); // Estado de abertura

  const content = typeof children === "function" ? children({ close: () => setOpen(false) }) : children;
  const triggerRender = trigger.render ?? <Button />;

  if (isMobile) {
    /* Mobile (Drawer) ------------------------------------------------------ */
    return (
      <Drawer open={open} onOpenChange={setOpen} showSwipeHandle swipeDirection="down">
        {/* Trigger */}
        <DrawerTrigger render={triggerRender}>{trigger.label}</DrawerTrigger>

        {/* Content */}
        <DrawerContent>
          {/* Header */}
          <DrawerHeader>
            <DrawerTitle>{title}</DrawerTitle>
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>

          {/* Body */}
          <div className="overflow-y-auto px-4 pb-8">{content}</div>
        </DrawerContent>
      </Drawer>
    );
  } else {
    /* Desktop (Dialog) ----------------------------------------------------- */
    return (
      <Dialog open={open} onOpenChange={setOpen}>
        {/* Trigger */}
        <DialogTrigger render={triggerRender}>{trigger.label}</DialogTrigger>

        {/* Content */}
        <DialogContent>
          {/* Header */}
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>

          {/* Body */}
          <div className="overflow-y-auto px-4 pb-8">{content}</div>
        </DialogContent>
      </Dialog>
    );
  }
}
