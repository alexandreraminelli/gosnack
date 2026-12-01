import { LoginForm, SignUpForm } from "@/features/auth";
import { Button } from "@/ui/primitives/button";
import { CardHeader } from "@/ui/primitives/card";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/ui/primitives/sheet";
import { Heading } from "@/ui/typography/heading";
import { Text } from "@/ui/typography/text";
import { Metadata } from "next";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

/* Metadata ----------------------------------------------------------------- */
/**
 * Metadados da página de login.
 */
export async function generateMetadata(): Promise<Metadata> {
  const texts = await getTranslations("core.auth.login");

  return {
    title: texts("single"),
  };
}

/* Page --------------------------------------------------------------------- */
/**
 * Página de login.
 */
export default function LoginPage() {
  // Textos
  const texts = useTranslations("core");

  return (
    <div className="space-y-10">
      <main className="space-y-5">
        {/* Header */}
        <CardHeader className="px-0 space-y-2 text-center md:text-start">
          {/* Título */}
          <Heading level="h1" size="h2">
            {texts("appName.complete")}
          </Heading>
          <Heading level="h2" size="h3">
            {texts("auth.login.title")}
          </Heading>
          {/* Subtítulo */}
          <Text variant="lead">{texts("auth.login.subtitle")}</Text>
        </CardHeader>

        {/* Form */}
        <LoginForm />
      </main>

      {/* Botão criar contas para teste */}
      {process.env.NODE_ENV === "development" && (
        <Sheet>
          <SheetTrigger className="w-full">
            <Button variant="secondary" className="w-full">
              {texts("auth.signUp.label")}
            </Button>
          </SheetTrigger>
          {/* Sheet com form de criar conta */}
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{texts("auth.signUp.title")}</SheetTitle>
              <SheetDescription>{texts("auth.signUp.subtitle")}</SheetDescription>
            </SheetHeader>
            {/* Form de adicionar usuário */}
            <SignUpForm className="px-4" />
          </SheetContent>
        </Sheet>
      )}
    </div>
  );
}
