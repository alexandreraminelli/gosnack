/* Props -------------------------------------------------------------------- */

import { IMAGES } from "@/core/constants/images";
import { ClassValue, cn } from "cn";
import Image from "next/image";

/**
 * Props do componente {@link UnitImage}.
 */
interface UnitImageProps {
  src: string | null;
  alt: string;
  className?: ClassValue;
}

/* Component ---------------------------------------------------------------- */
/**
 * Imagem da unidade, com ilustração padrão quando não há imagem.
 */
export function UnitImage({ src, alt, className }: UnitImageProps) {
  return (
    <div>
      <div className={cn("relative aspect-video overflow-hidden rounded-lg bg-muted", className)}>
        <Image src={src ?? IMAGES.illustrations.schoolUnit} alt={alt} fill sizes="(min-width: 640px) 24rem, 100vw" className={src ? "object-cover" : "object-contain p-6"} />
      </div>
    </div>
  );
}
