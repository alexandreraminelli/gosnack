import { ForgotPasswordForm } from "@/features/auth";
import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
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
        {/* Título */}
        <Heading level="h1" size="h2">
          {texts("auth.forgotPassword.title")}
        </Heading>

        {/* Subtítulo */}
        <Text variant="lead">{texts("auth.forgotPassword.subtitle")}</Text>
      </header>

      {/* Form */}
      <ForgotPasswordForm />
    </main>
  );
}
