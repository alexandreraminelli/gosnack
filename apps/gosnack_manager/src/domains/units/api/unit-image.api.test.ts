import { afterEach, describe, expect, it, vi } from "vitest";
import {
  deleteUnitImage,
  getUnitImagePath,
  getUnitImageUrl,
  isUnitImagePath,
  UNIT_IMAGE_MAX_BYTES,
  UNIT_IMAGES_BUCKET,
  uploadUnitImage,
} from "./unit-image.api";

const unitId = "123e4567-e89b-12d3-a456-426614174000";
const imageId = "987e6543-e21b-12d3-a456-426614174000";

function createSupabaseMock(uploadError: { message: string } | null = null) {
  const bucket = {
    upload: vi.fn().mockResolvedValue({ error: uploadError }),
    getPublicUrl: vi.fn().mockReturnValue({
      data: { publicUrl: `https://example.supabase.co/storage/v1/object/public/${UNIT_IMAGES_BUCKET}/${unitId}/${imageId}.jpg` },
    }),
    remove: vi.fn().mockResolvedValue({ data: [], error: null }),
  };
  const supabase = {
    storage: {
      from: vi.fn().mockReturnValue(bucket),
    },
  } as unknown as Parameters<typeof getUnitImageUrl>[0];

  return { supabase, bucket };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isUnitImagePath", () => {
  it("accepts a generated image path belonging to the unit", () => {
    expect(isUnitImagePath(unitId, `${unitId}/${imageId}.webp`)).toBe(true);
  });

  it.each([
    ["another unit", "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa/987e6543-e21b-12d3-a456-426614174000.jpg"],
    ["an invalid filename", `${unitId}/image.jpg`],
    ["an unsupported extension", `${unitId}/${imageId}.gif`],
  ])("rejects %s", (_description, path) => {
    expect(isUnitImagePath(unitId, path)).toBe(false);
  });
});

describe("getUnitImageUrl and getUnitImagePath", () => {
  it("builds a public URL for the image bucket", () => {
    const { supabase, bucket } = createSupabaseMock();
    const path = `${unitId}/${imageId}.jpg`;

    expect(getUnitImageUrl(supabase, path)).toBe(
      `https://example.supabase.co/storage/v1/object/public/${UNIT_IMAGES_BUCKET}/${path}`,
    );
    expect(supabase.storage.from).toHaveBeenCalledWith(UNIT_IMAGES_BUCKET);
    expect(bucket.getPublicUrl).toHaveBeenCalledWith(path);
  });

  it("extracts a path only from a public image bucket URL", () => {
    const path = `${unitId}/${imageId}.jpg`;

    expect(getUnitImagePath(`https://example.supabase.co/storage/v1/object/public/${UNIT_IMAGES_BUCKET}/${path}`)).toBe(
      path,
    );
    expect(getUnitImagePath(null)).toBeNull();
    expect(getUnitImagePath("https://example.com/image.jpg")).toBeNull();
  });
});

describe("uploadUnitImage", () => {
  it("rejects unsupported types and files above the size limit without uploading", async () => {
    const { supabase, bucket } = createSupabaseMock();

    await expect(uploadUnitImage(supabase, unitId, new File(["image"], "image.gif", { type: "image/gif" }))).resolves.toEqual({
      success: false,
      code: "invalidType",
    });
    await expect(
      uploadUnitImage(
        supabase,
        unitId,
        new File([new Uint8Array(UNIT_IMAGE_MAX_BYTES + 1)], "image.jpg", { type: "image/jpeg" }),
      ),
    ).resolves.toEqual({ success: false, code: "tooLarge" });

    expect(supabase.storage.from).not.toHaveBeenCalled();
    expect(bucket.upload).not.toHaveBeenCalled();
  });

  it("uploads supported files with the generated path and storage options", async () => {
    vi.stubGlobal("crypto", { randomUUID: vi.fn().mockReturnValue(imageId) });
    const { supabase, bucket } = createSupabaseMock();
    const file = new File(["image"], "image.png", { type: "image/png" });

    await expect(uploadUnitImage(supabase, unitId, file)).resolves.toEqual({
      success: true,
      path: `${unitId}/${imageId}.png`,
    });
    expect(supabase.storage.from).toHaveBeenCalledWith(UNIT_IMAGES_BUCKET);
    expect(bucket.upload).toHaveBeenCalledWith(`${unitId}/${imageId}.png`, file, {
      contentType: "image/png",
      cacheControl: "31536000",
    });
  });

  it.each([
    ["unauthorized", "forbidden"],
    ["new row violates row-level security policy", "forbidden"],
    ["unexpected storage error", "unknown"],
  ] as const)("maps a storage error to %s", async (message, code) => {
    vi.stubGlobal("crypto", { randomUUID: vi.fn().mockReturnValue(imageId) });
    const { supabase } = createSupabaseMock({ message });

    await expect(
      uploadUnitImage(supabase, unitId, new File(["image"], "image.jpg", { type: "image/jpeg" })),
    ).resolves.toEqual({ success: false, code });
  });
});

describe("deleteUnitImage", () => {
  it("removes the requested path from the image bucket", async () => {
    const { supabase, bucket } = createSupabaseMock();
    const path = `${unitId}/${imageId}.jpg`;

    await deleteUnitImage(supabase, path);

    expect(supabase.storage.from).toHaveBeenCalledWith(UNIT_IMAGES_BUCKET);
    expect(bucket.remove).toHaveBeenCalledWith([path]);
  });
});
