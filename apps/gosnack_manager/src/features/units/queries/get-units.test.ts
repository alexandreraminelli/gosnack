import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  fetchUnits: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/units", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/units")>();
  return {
    ...actual,
    getUnits: mocks.fetchUnits,
  };
});

import { getUnits } from "./get-units";

describe("getUnits query", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("forwards the params and returns the units and total", async () => {
    const supabase = {};
    const params = { search: "Central", page: 2, pageSize: 5 };
    mocks.createClient.mockResolvedValue(supabase);
    mocks.fetchUnits.mockResolvedValue({ success: true, units: [], total: 1 });

    await expect(getUnits(params)).resolves.toEqual({ units: [], total: 1 });

    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.fetchUnits).toHaveBeenCalledWith(supabase, params);
  });

  it("uses empty params by default", async () => {
    const supabase = {};
    mocks.createClient.mockResolvedValue(supabase);
    mocks.fetchUnits.mockResolvedValue({ success: true, units: [], total: 0 });

    await expect(getUnits()).resolves.toEqual({ units: [], total: 0 });

    expect(mocks.fetchUnits).toHaveBeenCalledWith(supabase, {});
  });

  it("throws the list error when the API returns a failure", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.fetchUnits.mockResolvedValue({ success: false, code: "forbidden" });

    await expect(getUnits()).rejects.toMatchObject({
      name: "QueryError",
      source: "getUnits",
      code: "forbidden",
      message: "getUnits failed: forbidden",
    });
  });
});
