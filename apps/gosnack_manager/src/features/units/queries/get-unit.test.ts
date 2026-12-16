import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  fetchUnit: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/units", () => ({
  getUnitById: mocks.fetchUnit,
}));

import { getUnit } from "./get-unit";

describe("getUnit query", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("loads the client, forwards the unit ID, and returns the unit", async () => {
    const supabase = {};
    const unit = { id: "unit-1", name: "Central" };
    mocks.createClient.mockResolvedValue(supabase);
    mocks.fetchUnit.mockResolvedValue({ success: true, data: unit });

    await expect(getUnit("unit-1")).resolves.toEqual(unit);

    expect(mocks.createClient).toHaveBeenCalledOnce();
    expect(mocks.fetchUnit).toHaveBeenCalledWith(supabase, "unit-1");
  });

  it("returns null when the unit is not found", async () => {
    const supabase = {};
    mocks.createClient.mockResolvedValue(supabase);
    mocks.fetchUnit.mockResolvedValue({ success: false, code: "notFound" });

    await expect(getUnit("missing-unit")).resolves.toBeNull();
    expect(mocks.fetchUnit).toHaveBeenCalledWith(supabase, "missing-unit");
  });

  it.each(["forbidden", "unknown"] as const)("throws for a %s API failure", async (code) => {
    const supabase = {};
    mocks.createClient.mockResolvedValue(supabase);
    mocks.fetchUnit.mockResolvedValue({ success: false, code });

    await expect(getUnit("unit-1")).rejects.toThrow(`Falha ao carregar a unidade (${code})`);
    expect(mocks.fetchUnit).toHaveBeenCalledWith(supabase, "unit-1");
  });
});
