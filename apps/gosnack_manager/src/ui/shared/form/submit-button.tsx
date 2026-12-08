"use client";

import { Button } from "@/ui/primitives/button";
import { Spinner } from "@/ui/primitives/spinner";
import { useFormStatus } from "react-dom";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link SubmitButton}.
 */
type SubmitButtonProps = { children: React.ReactNode; loadingLabel: string };

/* Component ---------------------------------------------------------------- */
/**
 * Botão de envio de formulário.
 *
 * Lê o estado de pendência do `<form>` pai.
 */
export function SubmitButton({ children, loadingLabel }: SubmitButtonProps) {
  const { pending } = useFormStatus(); // Estado de carregamento

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        // Carregando
        <>
          <Spinner data-icon="inline-start" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        // Normal
        children
      )}
    </Button>
  );
}
