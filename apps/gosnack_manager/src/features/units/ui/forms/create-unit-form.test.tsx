import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  action: vi.fn(),
  state: {
    status: "invalid",
    values: { name: "Escola Central", address: "Rua Um, 10" },
    fieldErrors: { address: ["addressDuplicate"] },
  },
}));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useActionState: () => [mocks.state, mocks.action],
  };
});

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/core/hooks/use-validation-message", () => ({
  useValidationMessage: () => (code?: string) => code,
}));

vi.mock("../../hooks/use-create-unit-feedback", () => ({
  useCreateUnitFeedback: vi.fn(),
}));

vi.mock("../../actions/create-unit.action", () => ({
  createUnitAction: vi.fn(),
}));

vi.mock("@/ui/shared/overlay/responsive-overlay-form", () => ({
  useResponsiveOverlay: () => ({ isMobile: false, close: vi.fn() }),
  ResponsiveOverlayFormFooter: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

import { CreateUnitForm } from "./create-unit-form";

describe("CreateUnitForm", () => {
  it("displays an address duplicate error on the address field", () => {
    render(<CreateUnitForm />);

    expect(screen.getByRole("textbox", { name: "entities.unit.fields.address.label" }).getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("addressDuplicate")).toBeDefined();
  });
});
