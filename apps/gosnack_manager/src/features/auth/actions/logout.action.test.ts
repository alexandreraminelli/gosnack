import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/auth", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/auth")>();
  return {
    ...actual,
    signOut: mocks.signOut,
  };
});

import { logoutAction } from "./logout.action";

describe("logoutAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.createClient.mockResolvedValue({});
  });

  it("signs out the current Supabase client and returns success", async () => {
    mocks.signOut.mockResolvedValue({ error: null });

    await expect(logoutAction()).resolves.toEqual({ error: null });
    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.signOut).toHaveBeenCalledWith({});
  });

  it("returns a sign-out error without hiding it", async () => {
    mocks.signOut.mockResolvedValue({ error: "unknown" });

    await expect(logoutAction()).resolves.toEqual({ error: "unknown" });
  });
});
