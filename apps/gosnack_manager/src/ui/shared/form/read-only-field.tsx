import { Field, FieldLabel } from "@/ui/primitives/field";
import { Input } from "@/ui/primitives/input";
import { ClassValue, cn } from "cn";

/* Props -------------------------------------------------------------------- */
/**
 * Props do componente {@link ReadOnlyField}.
 */
interface ReadOnlyFieldProps {
  label: string;
  value: string;

  className?: ClassValue;
}

/* Component ---------------------------------------------------------------- */
/**
 * Campo de somente leitura para exibir informações.
 */
export function ReadOnlyField({ label, value, className }: ReadOnlyFieldProps) {
  return (
    <Field className={cn(className)}>
      {/* Label */}
      <FieldLabel>{label}</FieldLabel>

      {/* Value */}
      <Input readOnly value={value} />
    </Field>
  );
}
