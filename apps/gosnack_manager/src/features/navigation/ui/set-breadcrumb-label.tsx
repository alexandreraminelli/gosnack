"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useBreadcrumb } from "./breadcrumb-provider";

/**
 * Define o label do último segmento do breadcrumb, caso a rota seja dinâmica.
 *
 * @return Não renderiza nada, apenas atualiza o label do breadcrumb.
 */
export function SetBreadcrumbLabel({ label }: { label: string }) {
  const pathname = usePathname();

  const { setLabel, clearLabel } = useBreadcrumb();

  useEffect(() => {
    setLabel(pathname, label);
    return () => clearLabel(pathname);
  }, [pathname, label, setLabel, clearLabel]);

  return null;
}
