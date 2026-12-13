"use client";

import { USER_ROLES } from "@/domains/auth";
import { SelectOption } from "@/ui/shared/form/select-field";
import { useTranslations } from "next-intl";

/**
 * Mapeamento das opções de papeis de usuário para campos de seleção (Select Fields).
 */
export function useRoleOptions(): SelectOption<(typeof USER_ROLES)[number]>[] {
  const texts = useTranslations("core.profile.role.options");
  return USER_ROLES.map((role) => ({ value: role, label: texts(`${role}.singular`) }));
}
