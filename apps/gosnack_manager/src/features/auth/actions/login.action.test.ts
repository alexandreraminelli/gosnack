import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  signInWithPassword: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/auth", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/auth")>();
  return {
    ...actual,
    signInWithPassword: mocks.signInWithPassword,
  };
});

import { loginAction } from "./login.action";

const initialState = { status: "idle", email: "" } as const;

function createFormData(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    formData.set(key, value);
  }
  return formData;
}

describe("loginAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns field errors and skips authentication when input is invalid", async () => {
    const result = await loginAction(
      initialState,
      createFormData({ email: "not-an-email", password: "" }),
    );

    expect(result).toMatchObject({
      status: "invalid",
      email: "not-an-email",
      fieldErrors: {
        email: "invalid_email",
        password: "required",
      },
    });
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.signInWithPassword).not.toHaveBeenCalled();
  });

  it("authenticates valid credentials and returns the requested in-app destination", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signInWithPassword.mockResolvedValue({ error: null });

    const result = await loginAction(
      initialState,
      createFormData({
        email: "person@example.com",
        password: "correct-password",
        next: "/unidades?status=ativas",
      }),
    );

    expect(result).toEqual({
      status: "success",
      email: "person@example.com",
      redirectTo: "/unidades?status=ativas",
    });
    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.signInWithPassword).toHaveBeenCalledWith({}, {
      email: "person@example.com",
      password: "correct-password",
    });
  });

  it("uses the home page as fallback for an external redirect destination", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signInWithPassword.mockResolvedValue({ error: null });

    const result = await loginAction(
      initialState,
      createFormData({
        email: "person@example.com",
        password: "correct-password",
        next: "https://example.com",
      }),
    );

    expect(result).toMatchObject({
      status: "success",
      redirectTo: "/dashboard",
    });
  });

  it("returns an authentication error without redirecting", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signInWithPassword.mockResolvedValue({ error: "invalid_credentials" });

    const result = await loginAction(
      initialState,
      createFormData({
        email: "person@example.com",
        password: "wrong-password",
      }),
    );

    expect(result).toEqual({
      status: "error",
      email: "person@example.com",
      code: "invalid_credentials",
    });
  });
});
