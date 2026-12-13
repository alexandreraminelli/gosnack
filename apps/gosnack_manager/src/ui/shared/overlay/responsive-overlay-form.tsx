"use client";

import { useIsMobile } from "@/core/hooks/use-mobile";
import { Button } from "@/ui/primitives/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/ui/primitives/dialog";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/ui/primitives/drawer";
import { createContext, useContext, useState } from "react";
import { useFormStatus } from "react-dom";

/* Context ------------------------------------------------------------------ */
/**
 * Contexto que informa aos filhos se o overlay atual é um {@link Drawer}
 * (mobile) ou um {@link Dialog} (desktop).
 */
const ResponsiveOverlayContext = createContext<{
  /** Valor do hook de media query. */
  isMobile: boolean;
  /** Callback para fechar o overlay. */
  close: () => void;
} | null>(null);

/**
 * Acesso ao overlay atual para fechar e saber se é mobile ou desktop.
 */
export function useResponsiveOverlay() {
  const overlay = useContext(ResponsiveOverlayContext);
  // Se usar o hook fora de um ResponsiveOverlayForm
  if (!overlay) throw new Error("`useResponsiveOverlay` deve ser usado dentro de um `ResponsiveOverlayForm`");
  return overlay;
}

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ResponsiveOverlayForm}.
 */
interface ResponsiveOverlayFormProps {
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
  children: React.ReactNode;
}

/* Component ---------------------------------------------------------------- */
/**
 * Overlay responsivo que renderiza um formulário em um {@link Dialog} em telas
 * grandes e um {@link Drawer} em telas pequenas.
 *
 * @see https://ui.shadcn.com/docs/components/base/drawer#responsive
 */
export function ResponsiveOverlayForm({ trigger, title, description, children }: ResponsiveOverlayFormProps) {
  // Hook de Media Query
  const isMobile = useIsMobile();

  // Estado de abertura
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  // Conteúdo do overlay
  const content = <ResponsiveOverlayContext value={{ isMobile, close }}>{children}</ResponsiveOverlayContext>;

  // Render do trigger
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

/* Footer ------------------------------------------------------------------- */
/**
 * Props do {@link ResponsiveOverlayFormFooter}.
 */
interface ResponsiveOverlayFormFooterProps {
  /** Texto do botão que fecha o overlay. */
  cancelLabel: string;

  /** Ação principal. Pode ser um {@link SubmitButton}. */
  children: React.ReactNode;
}

/**
 * Rodapé que vira {@link DialogFooter} no desktop e {@link DrawerFooter} no
 * mobile, já com o botão de cancelar e o de ação principal.
 *
 * Deve ficar dentro do `<form>` para o {@link SubmitButton} ler o estado do
 * form.
 */
export function ResponsiveOverlayFormFooter({ cancelLabel, children }: ResponsiveOverlayFormFooterProps) {
  // Obter media query do contexto
  const { isMobile } = useResponsiveOverlay();

  // Desabilitar cancelar enquanto envia o form
  const { pending } = useFormStatus();

  if (isMobile) {
    // Mobile: Drawer
    return (
      <DrawerFooter className="px-0">
        {/* Botão principal */}
        {children}

        {/* Botão cancelar */}
        <DrawerClose render={<Button variant="outline" />} disabled={pending}>
          {cancelLabel}
        </DrawerClose>
      </DrawerFooter>
    );
  } else {
    // Desktop: Dialog
    return (
      <DialogFooter className="px-0">
        {/* Botão cancelar */}
        <DialogClose render={<Button variant="outline" />}>{cancelLabel}</DialogClose>

        {/* Botão principal */}
        {children}
      </DialogFooter>
    );
  }
}
