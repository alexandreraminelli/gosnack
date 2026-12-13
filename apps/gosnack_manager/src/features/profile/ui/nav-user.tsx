"use client";

import { ICONS } from "@/core/constants/icons";
import { getFullName, getInitials } from "@/core/lib/user.utils";
import { AuthResult, Profile } from "@/domains/auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/ui/primitives/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/ui/primitives/dropdown-menu";
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/ui/primitives/sidebar";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslations } from "next-intl";
import { useLogoutToast } from "../../profile/hooks/use-logout-toast";

/* Props -------------------------------------------------------------------- */
/**
 * Props de {@link NavUser}.
 */
interface Props {
  profile: Profile;
  onLogout: () => Promise<AuthResult>;
}

/* Component ---------------------------------------------------------------- */
/**
 * Menu de navegação de opções do usuário no sidebar.
 */
export function NavUser({ profile, onLogout }: Props) {
  const { isMobile } = useSidebar();
  const texts = useTranslations("core");

  const showLogoutToast = useLogoutToast();

  /* Component -------------------------------------------------------------- */
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* Trigger ------------------------------------------------------ */}
          <DropdownMenuTrigger
            // Evitar que botão fique deslocado
            className="group-data-[collapsible=icon]:px-0! py-6"
            render={
              <SidebarMenuButton
                // Tooltip: nome + email
                tooltip={`${getFullName(profile.firstName, profile.lastName ?? "")} ${profile.email && `(${profile.email})`}`}
              />
            }
          >
            {/* User Tile */}
            <UserTile profile={profile} />

            {/* Arrow */}
            <HugeiconsIcon icon={isMobile ? ICONS.arrow.up : ICONS.arrow.right} className="ms-auto" />
          </DropdownMenuTrigger>

          {/* Content ------------------------------------------------------ */}
          <DropdownMenuContent
            side={isMobile ? "top" : "right"} // lado de abertura
            align="end" // alinhamento do conteúdo
            sideOffset={4} // distância do trigger
            className="w-fit"
          >
            <DropdownMenuGroup>
              {/* User Info -------------------------------------------------- */}
              <DropdownMenuLabel>
                <div className="flex items-center gap-2 px-1 py-1.5 text-start text-sm">
                  <UserTile profile={profile} />
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />

              {/* Options -------------------------------------------------- */}

              {/* TODO: Botão de minha conta */}
              <DropdownMenuItem>
                <HugeiconsIcon icon={ICONS.profile.user} />
                <span>{texts("profile.myAccount.label")}</span>
              </DropdownMenuItem>

              {/* Botão de logout */}
              <DropdownMenuItem variant="destructive" onClick={() => showLogoutToast(onLogout)}>
                <HugeiconsIcon icon={ICONS.auth.logout} />
                <span>{texts("auth.logout.label")}</span>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

/**
 * Tile com avatar, nome do usuário e e-mail.
 */
function UserTile({ profile }: Pick<Props, "profile">) {
  return (
    <>
      {/* Avatar ----------------------------------------------------------- */}
      <Avatar>
        <AvatarImage src={profile.avatarUrl} />
        <AvatarFallback className="bg-primary text-primary-foreground">{getInitials(profile.firstName, profile.lastName ?? "") || <HugeiconsIcon icon={ICONS.profile.user} />}</AvatarFallback>
      </Avatar>

      {/* Info ------------------------------------------------------------- */}
      <div className="grid flex-1 text-start text-sm leading-tight text-foreground">
        {/* Nome */}
        <span className="truncate font-medium">{getFullName(profile.firstName, profile.lastName ?? "")}</span>

        {/* E-mail */}
        <span className="truncate text-xs">{profile.email}</span>
      </div>
    </>
  );
}
