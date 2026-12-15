import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  signUpWithPassword: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/auth", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/auth")>();
  return {
    ...actual,
    signUpWithPassword: mocks.signUpWithPassword,
  };
});

import { signUpAction } from "./sign-up.action";

const initialState = { status: "idle", email: "" } as const;

function createFormData(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    formData.set(key, value);
  }
  return formData;
}

describe("signUpAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv("NODE_ENV", "development");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("does not create accounts outside development mode", async () => {
    vi.stubEnv("NODE_ENV", "production");

    const result = await signUpAction(
      initialState,
      createFormData({
        firstName: "Ana",
        lastName: "Silva",
        role: "teacher",
        email: "ana@example.com",
        password: "ValidPass1!",
      }),
    );

    expect(result).toEqual({ status: "idle" });
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.signUpWithPassword).not.toHaveBeenCalled();
  });

  it("returns field errors and skips Supabase when input is invalid", async () => {
    const result = await signUpAction(
      initialState,
      createFormData({
        firstName: "   ",
        lastName: "Silva",
        role: "invalid-role",
        email: "not-an-email",
        password: "weak",
      }),
    );

    expect(result).toMatchObject({
      status: "invalid",
      values: {
        firstName: "   ",
        lastName: "Silva",
        role: "invalid-role",
        email: "not-an-email",
      },
      fieldErrors: {
        firstName: ["required"],
        role: ["required"],
        email: ["invalid_email"],
      },
    });
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.signUpWithPassword).not.toHaveBeenCalled();
  });

  it("creates an account with parsed data and returns the requested in-app destination", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signUpWithPassword.mockResolvedValue({ error: null });

    const result = await signUpAction(
      initialState,
      createFormData({
        firstName: " Ana ",
        lastName: " Silva ",
        role: "teacher",
        email: "ana@example.com",
        password: "ValidPass1!",
        next: "/unidades?status=ativas",
      }),
    );

    expect(result).toEqual({
      status: "success",
      redirectTo: "/unidades?status=ativas",
    });
    expect(mocks.signUpWithPassword).toHaveBeenCalledWith({}, {
      firstName: "Ana",
      lastName: "Silva",
      role: "teacher",
      email: "ana@example.com",
      password: "ValidPass1!",
    });
  });

  it("uses the home page as fallback for an external redirect destination", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signUpWithPassword.mockResolvedValue({ error: null });

    const result = await signUpAction(
      initialState,
      createFormData({
        firstName: "Ana",
        lastName: "Silva",
        role: "teacher",
        email: "ana@example.com",
        password: "ValidPass1!",
        next: "https://example.com",
      }),
    );

    expect(result).toMatchObject({
      status: "success",
      redirectTo: "/dashboard",
    });
  });

  it("returns the authentication error without redirecting", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.signUpWithPassword.mockResolvedValue({ error: "email_exists" });

    const result = await signUpAction(
      initialState,
      createFormData({
        firstName: "Ana",
        lastName: "Silva",
        role: "teacher",
        email: "ana@example.com",
        password: "ValidPass1!",
      }),
    );

    expect(result).toEqual({
      status: "error",
      values: {
        firstName: "Ana",
        lastName: "Silva",
        role: "teacher",
        email: "ana@example.com",
      },
      code: "email_exists",
    });
  });
});
