import { NavSidebar, NavSidebarSkeleton } from "@/features/navigation";
import AppSidebarHeader from "@/app/(private)/_components/app-sidebar-header";
import { Sidebar, SidebarContent, SidebarSeparator, SidebarFooter } from "@/ui/primitives/sidebar";
import { Suspense } from "react";
import { NavUser } from "@/features/profile";

/**
 * Sidebar do dashboard.
 */
export default function AppSidebar() {
  return (
    <Sidebar variant="sidebar" collapsible="icon">
      {/* Header */}
      <AppSidebarHeader />

      {/* Nav Menu */}
      <SidebarContent>
        <Suspense fallback={<NavSidebarSkeleton />}>
          <NavSidebar />
        </Suspense>
      </SidebarContent>

      {/* Footer */}
      <SidebarSeparator className="mx-0" />
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
    </Sidebar>
  );
}
