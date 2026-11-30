import { NavSidebar, NavSidebarSkeleton } from "@/features/navigation";
import AppSidebarHeader from "@/app/(private)/_components/app-sidebar-header";
import { Sidebar, SidebarContent, SidebarSeparator, SidebarFooter } from "@/ui/primitives/sidebar";
import { Suspense } from "react";
import { NavUser } from "@/features/profile";
import { getCurrentProfile, logoutAction } from "@/features/auth";

/**
 * Sidebar do dashboard.
 */
export default async function AppSidebar() {
  // Obter dados do usuário
  const profile = await getCurrentProfile();
  if (!profile) return null;

  return (
    <Sidebar variant="sidebar" collapsible="icon">
      {/* Header */}
      <AppSidebarHeader />

      {/* Nav Menu */}
      <SidebarContent>
        <Suspense fallback={<NavSidebarSkeleton />}>
          <NavSidebar role={profile.role} />
        </Suspense>
      </SidebarContent>

      {/* Footer */}
      <SidebarSeparator className="mx-0" />
      <SidebarFooter>
        <NavUser profile={profile} onLogout={logoutAction} />
      </SidebarFooter>
    </Sidebar>
  );
}
