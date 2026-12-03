import { describe, expect, it, vi } from "vitest";
import { createUnit, getUnitById, getUnits, updateUnit } from "./units.api";

type SupabaseResult = {
  data: unknown;
  count: number | null;
  error: { code: string; message: string } | null;
};

function createSupabaseMock(result: SupabaseResult) {
  const response = Promise.resolve(result);
  const query = {
    insert: vi.fn(),
    update: vi.fn(),
    select: vi.fn(),
    single: vi.fn(),
    order: vi.fn(),
    range: vi.fn(),
    ilike: vi.fn(),
    eq: vi.fn(),
    maybeSingle: vi.fn(),
    then: response.then.bind(response),
  };

  query.insert.mockReturnValue(query);
  query.update.mockReturnValue(query);
  query.select.mockReturnValue(query);
  query.single.mockReturnValue(query);
  query.order.mockReturnValue(query);
  query.range.mockReturnValue(query);
  query.ilike.mockReturnValue(query);
  query.eq.mockReturnValue(query);
  query.maybeSingle.mockReturnValue(query);

  const client = {
    from: vi.fn().mockReturnValue(query),
  } as unknown as Parameters<typeof getUnits>[0];

  return { client, query };
}

describe("createUnit", () => {
  it("inserts the unit and returns its id", async () => {
    const { client, query } = createSupabaseMock({
      data: { id: "unit-1" },
      count: null,
      error: null,
    });

    await expect(createUnit(client, { name: "Central", address: "Rua Um" })).resolves.toEqual({
      success: true,
      id: "unit-1",
    });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.insert).toHaveBeenCalledWith({ name: "Central", address: "Rua Um" });
    expect(query.select).toHaveBeenCalledWith("id");
    expect(query.single).toHaveBeenCalled();
  });

  it.each([
    ["address", "duplicate key value violates unique constraint school_unit_address_key"],
    ["name", "duplicate key value violates unique constraint school_unit_name_key"],
  ] as const)("maps a duplicate %s error to its field", async (field, message) => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code: "23505", message },
    });

    await expect(createUnit(client, { name: "Central", address: "Rua Um" })).resolves.toEqual({
      success: false,
      field,
      code: "duplicate",
    });
  });

  it("returns an unknown error for other insert failures", async () => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code: "500", message: "Unexpected error" },
    });

    await expect(createUnit(client, { name: "Central", address: "Rua Um" })).resolves.toEqual({
      success: false,
      code: "unknown",
    });
  });
});

describe("getUnits", () => {
  it("applies a trimmed name search and the requested page", async () => {
    const { client, query } = createSupabaseMock({
      data: [],
      count: 23,
      error: null,
    });

    await expect(getUnits(client, { search: "  Central  ", page: 3, pageSize: 10 })).resolves.toEqual({
      success: true,
      units: [],
      total: 23,
    });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.select).toHaveBeenCalledWith("*", { count: "exact" });
    expect(query.order).toHaveBeenCalledWith("name");
    expect(query.range).toHaveBeenCalledWith(20, 29);
    expect(query.ilike).toHaveBeenCalledWith("name", "%Central%");
  });

  it("uses default pagination and skips a blank search", async () => {
    const { client, query } = createSupabaseMock({
      data: [],
      count: null,
      error: null,
    });

    await expect(getUnits(client, { search: "   " })).resolves.toEqual({
      success: true,
      units: [],
      total: 0,
    });

    expect(query.range).toHaveBeenCalledWith(0, 9);
    expect(query.ilike).not.toHaveBeenCalled();
  });

  it.each([
    ["42501", "forbidden"],
    ["other", "unknown"],
  ] as const)("maps query error %s to %s", async (code, expectedCode) => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code, message: "Query failed" },
    });

    await expect(getUnits(client, {})).resolves.toEqual({
      success: false,
      code: expectedCode,
    });
  });
});

describe("getUnitById", () => {
  it("returns the unit and filters out units marked for deletion", async () => {
    const unit = { id: "unit-1", name: "Central", address: "Rua Um", marked_for_deletion: false };
    const { client, query } = createSupabaseMock({
      data: unit,
      count: null,
      error: null,
    });

    await expect(getUnitById(client, "unit-1")).resolves.toEqual({
      success: true,
      unit,
    });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.select).toHaveBeenCalledWith("*");
    expect(query.eq).toHaveBeenNthCalledWith(1, "id", "unit-1");
    expect(query.eq).toHaveBeenNthCalledWith(2, "marked_for_deletion", false);
    expect(query.maybeSingle).toHaveBeenCalled();
  });

  it.each([
    ["42501", "forbidden"],
    ["22P02", "notFound"],
    ["other", "unknown"],
  ] as const)("maps query error %s to %s", async (code, expectedCode) => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code, message: "Query failed" },
    });

    await expect(getUnitById(client, "unit-1")).resolves.toEqual({
      success: false,
      code: expectedCode,
    });
  });

  describe("updateUnit", () => {
    it("updates the requested fields of a unit that is not marked for deletion", async () => {
      const patch = { name: "Central Nova" };
      const { client, query } = createSupabaseMock({
        data: { id: "unit-1" },
        count: null,
        error: null,
      });

      await expect(updateUnit(client, "unit-1", patch)).resolves.toEqual({ success: true });

      expect(client.from).toHaveBeenCalledWith("school_unit");
      expect(query.update).toHaveBeenCalledWith(patch);
      expect(query.eq).toHaveBeenNthCalledWith(1, "id", "unit-1");
      expect(query.eq).toHaveBeenNthCalledWith(2, "marked_for_deletion", false);
      expect(query.select).toHaveBeenCalledWith("id");
      expect(query.maybeSingle).toHaveBeenCalled();
    });

    it.each([
      ["address", 'duplicate key value violates unique constraint "school_unit_address_key"'],
      ["name", 'duplicate key value violates unique constraint "school_unit_name_key"'],
    ] as const)("maps a duplicate %s error to its field", async (field, message) => {
      const { client } = createSupabaseMock({
        data: null,
        count: null,
        error: { code: "23505", message },
      });

      await expect(updateUnit(client, "unit-1", { name: "Central Nova" })).resolves.toEqual({
        success: false,
        code: "duplicate",
        field,
      });
    });

    it.each([
      ["42501", "forbidden"],
      ["22P02", "notFound"],
      ["other", "unknown"],
    ] as const)("maps query error %s to %s", async (code, expectedCode) => {
      const { client } = createSupabaseMock({
        data: null,
        count: null,
        error: { code, message: "Query failed" },
      });

      await expect(updateUnit(client, "unit-1", { address: "Rua Dois" })).resolves.toEqual({
        success: false,
        code: expectedCode,
      });
    });

    it("returns notFound when no unit is updated", async () => {
      const { client } = createSupabaseMock({
        data: null,
        count: null,
        error: null,
      });

      await expect(updateUnit(client, "unit-1", { address: "Rua Dois" })).resolves.toEqual({
        success: false,
        code: "notFound",
      });
    });
  });

  it("returns notFound when the query succeeds without a matching unit", async () => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: null,
    });

    await expect(getUnitById(client, "unit-1")).resolves.toEqual({
      success: false,
      code: "notFound",
    });
  });
});
