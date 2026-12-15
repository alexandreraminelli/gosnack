import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  createUnit: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/units", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/units")>();
  return {
    ...actual,
    createUnit: mocks.createUnit,
  };
});

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

import { ROUTES } from "@/core/constants/navigation/routes";
import { createUnitAction } from "./create-unit.action";

const initialState = { status: "idle" } as const;

function createFormData(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    formData.set(key, value);
  }
  return formData;
}

describe("createUnitAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects invalid values without calling Supabase", async () => {
    const result = await createUnitAction(
      initialState,
      createFormData({ name: "   ", address: "   " }),
    );

    expect(result).toEqual({
      status: "invalid",
      values: { name: "", address: "" },
      fieldErrors: {
        name: ["nameRequired"],
        address: ["addressRequired"],
      },
    });
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.createUnit).not.toHaveBeenCalled();
  });

  it("creates a unit with trimmed values and revalidates the units list", async () => {
    const supabase = {};
    mocks.createClient.mockResolvedValue(supabase);
    mocks.createUnit.mockResolvedValue({ success: true, id: "unit-1" });

    const result = await createUnitAction(
      initialState,
      createFormData({ name: "  Escola Central  ", address: "  Rua Um, 10  " }),
    );

    expect(result).toEqual({
      status: "success",
      unitId: "unit-1",
      name: "Escola Central",
    });
    expect(mocks.createUnit).toHaveBeenCalledWith(supabase, {
      name: "Escola Central",
      address: "Rua Um, 10",
    });
    expect(mocks.revalidatePath).toHaveBeenCalledWith(ROUTES.units.list);
  });

  it("returns a field error when the unit name already exists", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.createUnit.mockResolvedValue({ success: false, code: "duplicate", field: "name" });

    const result = await createUnitAction(
      initialState,
      createFormData({ name: "Escola Central", address: "Rua Um, 10" }),
    );

    expect(result).toEqual({
      status: "invalid",
      values: { name: "Escola Central", address: "Rua Um, 10" },
      fieldErrors: { name: ["nameDuplicate"] },
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("returns a field error when the unit address already exists", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.createUnit.mockResolvedValue({ success: false, code: "duplicate", field: "address" });

    const result = await createUnitAction(
      initialState,
      createFormData({ name: "Escola Central", address: "Rua Um, 10" }),
    );

    expect(result).toEqual({
      status: "invalid",
      values: { name: "Escola Central", address: "Rua Um, 10" },
      fieldErrors: { address: ["addressDuplicate"] },
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("returns a generic error when unit creation fails unexpectedly", async () => {
    mocks.createClient.mockResolvedValue({});
    mocks.createUnit.mockResolvedValue({ success: false, code: "unknown" });

    const result = await createUnitAction(
      initialState,
      createFormData({ name: "Escola Central", address: "Rua Um, 10" }),
    );

    expect(result).toEqual({
      status: "error",
      values: { name: "Escola Central", address: "Rua Um, 10" },
      code: "createFailed",
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
