import { ForgotPasswordForm } from "@/features/auth";
import { TitleWithSubtitle } from "@/ui/typography/components/title-with-subtitle";
import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

/* Metadata ----------------------------------------------------------------- */
/**
 * Metadados da página de recuperar senha.
 */
export async function generateMetadata(): Promise<Metadata> {
  const texts = await getTranslations("core.auth.forgotPassword");

  return {
    title: texts("title"),
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de Recuperar Senha.
 */
export default function PasswordRecoveryPage() {
  const texts = useTranslations("core"); // Textos

  return (
    <main className="w-full max-w-sm space-y-4">
      {/* Header */}
      <header className="px-0 space-y-2 text-center md:text-start">
        <TitleWithSubtitle level="h1" size="h2" title={texts("auth.forgotPassword.title")} subtitle={texts("auth.forgotPassword.subtitle")} />
      </header>

      {/* Form */}
      <ForgotPasswordForm />
    </main>
  );
}
