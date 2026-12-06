import { ICONS } from "@/core/constants/icons";
import { Alert, AlertDescription, AlertTitle } from "@/ui/primitives/alert";
import { HugeiconsIcon } from "@hugeicons/react";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ErrorAlert}.
 */
interface ErrorAlertProps {
  /** Título da mensagem de erro. */
  title: string;
  /** Descrição da mensagem de erro. */
  description?: string;
}

/* Component ---------------------------------------------------------------- */
/**
 * Alert de erro para exibir mensagens de feedback de falha.
 */
export function ErrorAlert({ title, description }: ErrorAlertProps) {
  return (
    <Alert variant="destructive">
      {/* Ícone */}
      <HugeiconsIcon icon={ICONS.feedback.error} />

      {/* Título */}
      <AlertTitle>{title}</AlertTitle>

      {/* Descrição */}
      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}
