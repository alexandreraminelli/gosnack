import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  showLogoutToast: vi.fn((logout: () => Promise<unknown>) => logout()),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => {
    const translations: Record<string, string> = {
      "auth.logout.label": "Sair da conta",
      "profile.myAccount.label": "Minha Conta",
    };
    return translations[key] ?? key;
  },
}));

vi.mock("@/core/hooks/use-mobile", () => ({
  useIsMobile: () => false,
}));

vi.mock("../hooks/use-logout-toast", () => ({
  useLogoutToast: () => mocks.showLogoutToast,
}));

import { NavUser } from "./nav-user";
import { SidebarProvider } from "@/ui/primitives/sidebar";

describe("NavUser", () => {
  it("runs the logout flow when the user selects the logout menu item", async () => {
    const onLogout = vi.fn().mockResolvedValue({ error: null });

    render(
      <SidebarProvider>
        <NavUser
          profile={{
            uid: "user-1",
            firstName: "Ana",
            lastName: "Silva",
            email: "ana@example.com",
            role: "teacher",
          }}
          onLogout={onLogout}
        />
      </SidebarProvider>,
    );

    fireEvent.click(screen.getByRole("button", { name: /Ana Silva/ }));
    fireEvent.click(await screen.findByRole("menuitem", { name: "Sair da conta" }));

    await waitFor(() => {
      expect(mocks.showLogoutToast).toHaveBeenCalledWith(onLogout);
      expect(onLogout).toHaveBeenCalledOnce();
    });
  });
});
