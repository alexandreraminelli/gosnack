import { AdminDashboard } from "@/app/(private)/dashboard/_components/admin-dashboard";
import { getCurrentProfile } from "@/features/auth";

/**
 * Página inicial após a autenticação.
 */
export default async function HomePage() {
  // Obter papel do usuário
  const profile = await getCurrentProfile();
  if (!profile) return null;

  if (profile.role === "admin") {
    return <AdminDashboard />;
  }

  // Fallback
  return (
    <div className="flex h-svh w-full items-center justify-center gap-2">
      <h1>Página Inicial</h1>
    </div>
  );
}
