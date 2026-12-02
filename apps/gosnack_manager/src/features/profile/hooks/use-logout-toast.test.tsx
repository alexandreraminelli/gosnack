import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  replace: vi.fn(),
  toastPromise: vi.fn((promise: Promise<unknown>) => promise),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: mocks.replace }),
}));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/ui/primitives/toast", () => ({
  toast: { promise: mocks.toastPromise },
}));

import { useLogoutToast } from "./use-logout-toast";

describe("useLogoutToast", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("shows toast states and redirects to login after successful logout", async () => {
    const { result } = renderHook(() => useLogoutToast());
    const logout = vi.fn().mockResolvedValue({ error: null });

    await act(async () => {
      await result.current(logout);
    });

    expect(mocks.toastPromise).toHaveBeenCalledWith(expect.any(Promise), {
      loading: "loading",
      success: "success",
      error: "error",
    });
    expect(mocks.replace).toHaveBeenCalledWith("/auth/login");
  });

  it("does not redirect when logout fails", async () => {
    const { result } = renderHook(() => useLogoutToast());
    const logout = vi.fn().mockResolvedValue({ error: "sign-out-failed" });

    await expect(result.current(logout)).rejects.toThrow("sign-out-failed");
    expect(mocks.replace).not.toHaveBeenCalled();
  });
});
