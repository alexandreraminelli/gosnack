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
const imagePath = `${unitId}/987e6543-e21b-12d3-a456-426614174000.jpg`;
const imageUrl = `https://example.supabase.co/${imagePath}`;
const previousImagePath = `${unitId}/aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa.png`;
const previousImageUrl = `https://example.supabase.co/${previousImagePath}`;

function givenValidImagePath() {
  const supabase = {};
  mocks.isUnitImagePath.mockReturnValue(true);
  mocks.createClient.mockResolvedValue(supabase);
  return supabase;
}

function givenUnitWithImage(image_url: string | null) {
  mocks.getUnitById.mockResolvedValue({ success: true, data: { image_url } });
}

describe("setUnitImageAction", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("rejects an invalid image path before creating a client", async () => {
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
  ] as const)("maps a unit lookup failure (%s) to %s", async (code, expectedCode) => {
    const supabase = givenValidImagePath();
    mocks.getUnitById.mockResolvedValue({ success: false, code });

    await expect(setUnitImageAction(unitId, imagePath)).resolves.toEqual({
      success: false,
      code: expectedCode,
    });

    expect(mocks.getUnitById).toHaveBeenCalledWith(supabase, unitId);
    expect(mocks.updateUnit).not.toHaveBeenCalled();
    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });

  it("saves the new image before removing the old image and revalidating routes", async () => {
    const supabase = givenValidImagePath();
    givenUnitWithImage(previousImageUrl);
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.getUnitImagePath.mockReturnValue(previousImagePath);
    mocks.updateUnit.mockResolvedValue({ success: true });

    await expect(setUnitImageAction(unitId, imagePath)).resolves.toEqual({ success: true });

    expect(mocks.getUnitImageUrl).toHaveBeenCalledWith(supabase, imagePath);
    expect(mocks.updateUnit).toHaveBeenCalledWith(supabase, unitId, { image_url: imageUrl });
    expect(mocks.getUnitImagePath).toHaveBeenCalledWith(previousImageUrl);
    expect(mocks.deleteUnitImage).toHaveBeenCalledWith(supabase, previousImagePath);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(1, ROUTES.units.list);
    expect(mocks.revalidatePath).toHaveBeenNthCalledWith(2, ROUTES.units.details(unitId));
    expect(mocks.deleteUnitImage.mock.invocationCallOrder[0]).toBeGreaterThan(
      mocks.updateUnit.mock.invocationCallOrder[0],
    );
  });

  it("does not remove an image when the unit has no previous image", async () => {
    givenValidImagePath();
    givenUnitWithImage(null);
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.getUnitImagePath.mockReturnValue(null);
    mocks.updateUnit.mockResolvedValue({ success: true });

    await expect(setUnitImageAction(unitId, imagePath)).resolves.toEqual({ success: true });

    expect(mocks.getUnitImagePath).toHaveBeenCalledWith(null);
    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).toHaveBeenCalledTimes(2);
  });

  it.each([
    ["notFound", "notFound"],
    ["forbidden", "forbidden"],
    ["unknown", "updateFailed"],
  ] as const)("maps an image update failure (%s) to %s", async (code, expectedCode) => {
    givenValidImagePath();
    givenUnitWithImage(previousImageUrl);
    mocks.getUnitImageUrl.mockReturnValue(imageUrl);
    mocks.updateUnit.mockResolvedValue({ success: false, code });

    await expect(setUnitImageAction(unitId, imagePath)).resolves.toEqual({
      success: false,
      code: expectedCode,
    });

    expect(mocks.deleteUnitImage).not.toHaveBeenCalled();
    expect(mocks.revalidatePath).not.toHaveBeenCalled();
  });
});
