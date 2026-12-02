import AppHeader from "@/app/(private)/_components/app-header";
import AppSidebar from "@/app/(private)/_components/app-sidebar";
import { SidebarProvider } from "@/ui/primitives/sidebar";
import { Suspense } from "react";

/**
 * Layout das páginas privadas do sistema.
 */
export default function PrivateLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <SidebarProvider>
        <div className="flex flex-1">
          {/* Sidebar */}
          {/* TODO(Sidebar): Skeleton pra Sidebar */}
          <Suspense fallback={<div></div>}>
            <AppSidebar />
          </Suspense>

          <div className="flex flex-col flex-1">
            {/* Header */}
            <AppHeader />

            {/* Conteúdo */}
            <div className="px-4 pt-3.5 pb-10">{children}</div>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
