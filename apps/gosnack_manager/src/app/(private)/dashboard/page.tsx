import { AdminDashboard } from "@/app/(private)/dashboard/_components/admin/admin-dashboard";
import { getCurrentProfile } from "@/features/auth";
import { Suspense } from "react";

/**
 * Página inicial após a autenticação.
 */
export default async function HomePage() {
  return (
    <Suspense
      fallback={<div role="status">Carregando Dashboard....</div>} // TODO(Dashboard): Adicionar Skeleton
    >
      <DashboardContent />
    </Suspense>
  );
}

/**
 * Conteúdo da página de dashboard.
 */
async function DashboardContent() {
  // Obter papel do usuário
  const profile = await getCurrentProfile();
  if (!profile) return null;

  if (profile.role === "admin") {
    return <AdminDashboard />;
  }

  // Fallback
  // TODO(Dashboard): Mensagem de erro
  return (
    <div className="flex h-svh w-full items-center justify-center gap-2">
      <h1>Página Inicial</h1>
    </div>
  );
}
