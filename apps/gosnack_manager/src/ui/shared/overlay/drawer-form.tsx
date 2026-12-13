"use client";

import { useIsMobile } from "@/core/hooks/use-mobile";
import { Button } from "@/ui/primitives/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/ui/primitives/drawer";
import { createContext, useContext, useState } from "react";
import { useFormStatus } from "react-dom";

/* Context ------------------------------------------------------------------ */
/**
 * Contexto do {@link DrawerForm}.
 * Informa aos filhos a Media Query e fornece um callback para fechar o drawer.
 */
const DrawerFormContext = createContext<{
  /** Valor do hook de media query. */
  isMobile: boolean;
  /** Callback para fechar o overlay. */
  close: () => void;
} | null>(null);

/**
 * Acesso ao drawer atual para fechar e saber se é mobile ou desktop.
 */
export function useDrawerForm() {
  const drawer = useContext(DrawerFormContext);
  // Se usar o hook fora de um DrawerForm
  if (!drawer) throw new Error("`useDrawerForm` deve ser usado dentro de um `DrawerForm`");
  return drawer;
}

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link DrawerForm}.
 */
interface DrawerFormProps {
  /** Trigger visível que abre o drawer ({@link DrawerTrigger}). */
  trigger: {
    /** Elemento que o trigger renderiza. Por padrão, {@link Button}. */
    render?: React.ReactElement;
    /** Conteúdo do trigger. */
    label: React.ReactNode;
  };

  /** Título no cabeçalho do Drawer ({@link DrawerTitle}). */
  title: string;
  /** Descrição no cabeçalho do Drawer ({@link DrawerDescription}). */
  description?: string;

  /** Conteúdo do drawer ({@link DrawerContent}).*/
  children: React.ReactNode;
}

/* Component ---------------------------------------------------------------- */
/**
 * Componente que exibe um {@link Drawer} responsivo com um formulário dentro.
 *
 * @see https://ui.shadcn.com/docs/components/base/drawer
 */
export function DrawerForm({ trigger, title, description, children }: DrawerFormProps) {
  const isMobile = useIsMobile(); // Hook de Media Query

  const [open, setOpen] = useState(false); // Estado de abertura

  // Função para fechar o drawer
  const close = () => setOpen(false);

  // Conteúdo do drawer
  const content = <DrawerFormContext value={{ isMobile, close }}>{children}</DrawerFormContext>;

  // Render do trigger
  const triggerRender = trigger.render ?? <Button />;

  return (
    <Drawer
      // Estado de abertura
      open={open}
      onOpenChange={setOpen}
      // Responsividade
      showSwipeHandle={isMobile}
      swipeDirection={isMobile ? "down" : "right"}
    >
      {/* Trigger ---------------------------------------------------------- */}
      <DrawerTrigger render={triggerRender}>{trigger.label}</DrawerTrigger>

      {/* Content ---------------------------------------------------------- */}
      <DrawerContent>
        {/* Header */}
        <DrawerHeader>
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>

        {/* Form */}
        <div className="px-4 flex min-h-0 flex-1 flex-col">{content}</div>
      </DrawerContent>
    </Drawer>
  );
}

/* Footer ------------------------------------------------------------------- */
/**
 * Props do {@link DrawerFormFooter}.
 */
interface DrawerFormFooterProps {
  /** Texto do botão que fecha o drawer. */
  cancelLabel: string;

  /** Botão de ação principal. Pode ser um {@link SubmitButton}. */
  children: React.ReactNode;
}

/**
 * Rodapé do {@link DrawerForm} com botão de cancelar e ação principal.
 *
 * Deve ficar dentro do `<form>` para o {@link SubmitButton} ler o estado do form.
 */
export function DrawerFormFooter({ cancelLabel, children }: DrawerFormFooterProps) {
  // Desabilitar cancelar enquanto envia o form
  const { pending } = useFormStatus();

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
}
