import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  createClient: vi.fn(),
  deleteUnitImage: vi.fn(),
  getUnitById: vi.fn(),
  getUnitImagePath: vi.fn(),
  getUnitImageUrl: vi.fn(),
  isUnitImagePath: vi.fn(),
  revalidatePath: vi.fn(),
  updateUnit: vi.fn(),
}));

vi.mock("@/core/supabase/server", () => ({
  createClient: mocks.createClient,
}));

vi.mock("@/domains/units", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/domains/units")>();
  return {
    ...actual,
    deleteUnitImage: mocks.deleteUnitImage,
    getUnitById: mocks.getUnitById,
    getUnitImagePath: mocks.getUnitImagePath,
    getUnitImageUrl: mocks.getUnitImageUrl,
    isUnitImagePath: mocks.isUnitImagePath,
    updateUnit: mocks.updateUnit,
  };
});

vi.mock("next/cache", () => ({
  revalidatePath: mocks.revalidatePath,
}));

import { ROUTES } from "@/core/constants/navigation/routes";
import { setUnitImageAction } from "./set-unit-image.action";

const unitId = "123e4567-e89b-12d3-a456-426614174000";
const path = `${unitId}/987e6543-e21b-12d3-a456-426614174000.jpg`;
const imageUrl = `https://example.supabase.co/${path}`;
const previousPath = `${unitId}/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.png`;

describe("setUnitImageAction", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("rejects an invalid image path without creating a Supabase client", async () => {
    mocks.isUnitImagePath.mockReturnValue(false);

    await expect(setUnitImageAction(unitId, "invalid-path")).resolves.toEqual({
      success: false,
      code: "invalidPath",
    });

    expect(mocks.createClient).not.toHaveBeenCalled();
    expect(mocks.getUnitById).not.toHaveBeenCalled();
    expect(mocks.updateUnit).not.toHaveBeenCalled();
  });

  it.each([
    ["notFound", "notFound"],
    ["forbidden", "forbidden"],
    ["unknown", "updateFailed"],
  ] as const)("maps a unit lookup failure (%s)", async (code, expectedCode) => {
    const supabase = {};
    mocks.isUnitImagePath.mockReturnValue(true);
    mocks.createClient.mockResolvedValue(supabase);
    mocks.getUnitById.mockResolvedValue({ success: false, code });

    await expect(setUnitImageAction(unitId, path)).resolves.toEqual({
      success: false,
      code: expectedCode,
    });

    expect(mocks.getUnitById).toHaveBeenCalledWith(supabase, unitId);
    expect(mocks.updateUnit).not.toHaveBeenCalled();
    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("updates the image, removes its previous file, and revalidates unit routes", async () => {
    const supabase = {};
    mocks.isUnitImagePath.mockReturnValue(true);
    mocks.createClient.mockResolvedValue(supabase);
    mocks.getUnitById.mockResolvedValue({
      success: true,
      unit: { image_url: `https://example.supabase.co/${previousPath}` },
    });
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.getUnitImagePath.mockReturnValue(previousPath);
    mocks.updateUnit.mockResolvedValue({ success: true });

    await expect(setUnitImageAction(unitId, path)).resolves.toEqual({ success: true });

    expect(mocks.updateUnit).toHaveBeenCalledWith(supabase, unitId, { image_url: imageUrl });
    expect(mocks.deleteUnitImage).toHaveBeenCalledWith(supabase, previousPath);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(1, ROUTES.units.list);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(2, ROUTES.units.details(unitId));
  });

  it("does not delete a previous file when the unit has no image", async () => {
    mocks.isUnitImagePath.mockReturnValue(true);
    mocks.createClient.mockResolvedValue({});
    mocks.getUnitById.mockResolvedValue({ success: true, unit: { image_url: null } });
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.getUnitImagePath.mockReturnValue(null);
    mocks.updateUnit.mockResolvedValue({ success: true });

    await expect(setUnitImageAction(unitId, path)).resolves.toEqual({ success: true });

    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["notFound", "notFound"],
    ["forbidden", "forbidden"],
    ["unknown", "updateFailed"],
  ] as const)("maps an image update failure (%s)", async (code, expectedCode) => {
    mocks.isUnitImagePath.mockReturnValue(true);
    mocks.createClient.mockResolvedValue({});
    mocks.getUnitById.mockResolvedValue({ success: true, unit: { image_url: null } });
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.updateUnit.mockResolvedValue({ success: false, code });

    await expect(setUnitImageAction(unitId, path)).resolves.toEqual({
      success: false,
      code: expectedCode,
    });

    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
