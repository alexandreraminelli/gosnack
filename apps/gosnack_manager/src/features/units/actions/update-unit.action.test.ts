import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  updateUnit: vi.fn(),
  revalidatePath: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/units", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/units")>();
  return {
    ...actual,
    updateUnit: mocks.updateUnit,
  };
});

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

import { ROUTES } from "@/core/constants/navigation/routes";
import { updateUnitAction } from "./update-unit.action";

const initialState = { status: "idle" } as const;

function createFormData(values: Record<string, string>) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    formData.set(key, value);
  }
  return formData;
}

describe("updateUnitAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns field errors for invalid values without calling Supabase", async () => {
    const result = await updateUnitAction("unit-1", initialState, createFormData({ name: "   ", address: "   " }));

    expect(result).toEqual({
      status: "invalid",
      values: { name: "", address: "" },
      fieldErrors: { name: "nameRequired", address: "addressRequired" },
    });
    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.updateUnit).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("updates with trimmed values and revalidates the list and details paths", async () => {
    const supabase = {};
    mocks.createClient.mockResolvedValue(supabase);
    mocks.updateUnit.mockResolvedValue({ success: true });

    await expect(
      updateUnitAction(
        "unit-1",
        initialState,
        createFormData({ name: "  Escola Central  ", address: "  Rua Um, 10  " }),
      ),
    ).resolves.toEqual({ status: "success", name: "Escola Central" });

    expect(mocks.updateUnit).toHaveBeenCalledWith(supabase, "unit-1", {
      name: "Escola Central",
      address: "Rua Um, 10",
    });
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(1, ROUTES.units.list);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(2, ROUTES.units.details("unit-1"));
  });

  it.each(["name", "address"] as const)("returns a field error when the %s is duplicated", async (field) => {
    const values = { name: "Escola Central", address: "Rua Um, 10" };
    mocks.createClient.mockResolvedValue({});
    mocks.updateUnit.mockResolvedValue({ success: false, code: "duplicate", field });

    await expect(updateUnitAction("unit-1", initialState, createFormData(values))).resolves.toEqual({
      status: "invalid",
      values,
      fieldErrors: { [field]: `${field}Duplicate` },
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it.each([
    ["notFound", "notFound"],
    ["forbidden", "updateFailed"],
    ["unknown", "updateFailed"],
  ] as const)("maps the %s API failure to the %s form error", async (code, formError) => {
    const values = { name: "Escola Central", address: "Rua Um, 10" };
    mocks.createClient.mockResolvedValue({});
    mocks.updateUnit.mockResolvedValue({ success: false, code });

    await expect(updateUnitAction("unit-1", initialState, createFormData(values))).resolves.toEqual({
      status: "error",
      values,
      formError,
    });
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
