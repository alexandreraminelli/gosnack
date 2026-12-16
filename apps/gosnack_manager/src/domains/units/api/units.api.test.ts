import { describe, expect, it, vi } from "vitest";
import { countUnits, createUnit, getUnitById, getUnits, updateUnit } from "./units.api";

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
  it("inserts the unit and returns its ID", async () => {
    const input = { name: "Central", address: "Rua Um" };
    const { client, query } = createSupabaseMock({
      data: { id: "unit-1" },
      count: null,
      error: null,
    });

    await expect(createUnit(client, input)).resolves.toEqual({ success: true, id: "unit-1" });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.insert).toHaveBeenCalledWith(input);
    expect(query.select).toHaveBeenCalledWith("id");
    expect(query.single).toHaveBeenCalledOnce();
  });

  it.each([
    ["address", "duplicate key value violates unique constraint school_unit_address_key"],
    ["name", "duplicate key value violates unique constraint school_unit_name_key"],
  ] as const)("identifies a duplicate %s", async (field, message) => {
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

  it("returns an unknown error when insertion fails unexpectedly", async () => {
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

describe("countUnits", () => {
  it("counts only units not marked for deletion", async () => {
    const { client, query } = createSupabaseMock({
      data: null,
      count: 4,
      error: null,
    });

    await expect(countUnits(client)).resolves.toEqual({ success: true, count: 4 });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.select).toHaveBeenCalledWith("", { count: "exact" });
    expect(query.eq).toHaveBeenCalledWith("marked_for_deletion", false);
  });

  it("returns zero when Supabase does not provide a count", async () => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: null,
    });

    await expect(countUnits(client)).resolves.toEqual({ success: true, count: 0 });
  });

  it.each([
    ["42501", "forbidden"],
    ["other", "unknown"],
  ] as const)("maps count error %s to %s", async (code, expectedCode) => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code, message: "Count failed" },
    });

    await expect(countUnits(client)).resolves.toEqual({ success: false, code: expectedCode });
  });
});

describe("getUnits", () => {
  it("filters deleted units and applies the search and requested page", async () => {
    const { client, query } = createSupabaseMock({
      data: [],
      count: 23,
      error: null,
    });

    await expect(getUnits(client, { search: "  Central_%  ", page: 3, pageSize: 10 })).resolves.toEqual({
      success: true,
      data: [],
      total: 23,
    });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.select).toHaveBeenCalledWith("*", { count: "exact" });
    expect(query.eq).toHaveBeenCalledWith("marked_for_deletion", false);
    expect(query.order).toHaveBeenCalledWith("name");
    expect(query.range).toHaveBeenCalledWith(20, 29);
    expect(query.ilike).toHaveBeenCalledWith("name", "%Central\\_\\%%");
  });

  it("uses default pagination and skips a blank search", async () => {
    const { client, query } = createSupabaseMock({
      data: [],
      count: null,
      error: null,
    });

    await expect(getUnits(client, { search: "   " })).resolves.toEqual({
      success: true,
      data: [],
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

    await expect(getUnits(client, {})).resolves.toEqual({ success: false, code: expectedCode });
  });
});

describe("getUnitById", () => {
  it("returns a unit matching the ID that is not marked for deletion", async () => {
    const unit = { id: "unit-1", name: "Central", address: "Rua Um", marked_for_deletion: false };
    const { client, query } = createSupabaseMock({
      data: unit,
      count: null,
      error: null,
    });

    await expect(getUnitById(client, "unit-1")).resolves.toEqual({ success: true, data: unit });

    expect(client.from).toHaveBeenCalledWith("school_unit");
    expect(query.select).toHaveBeenCalledWith("*");
    expect(query.eq).toHaveBeenNthCalledWith(1, "id", "unit-1");
    expect(query.eq).toHaveBeenNthCalledWith(2, "marked_for_deletion", false);
    expect(query.maybeSingle).toHaveBeenCalledOnce();
  });

  it.each([
    ["42501", "forbidden"],
    ["22P02", "unknown"],
    ["other", "unknown"],
  ] as const)("maps query error %s to %s", async (code, expectedCode) => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: { code, message: "Query failed" },
    });

    await expect(getUnitById(client, "unit-1")).resolves.toEqual({ success: false, code: expectedCode });
  });

  it("returns notFound when no unit matches the ID", async () => {
    const { client } = createSupabaseMock({
      data: null,
      count: null,
      error: null,
    });

    await expect(getUnitById(client, "missing-unit")).resolves.toEqual({ success: false, code: "notFound" });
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
    expect(query.maybeSingle).toHaveBeenCalledOnce();
  });

  it.each([
    ["address", 'duplicate key value violates unique constraint "school_unit_address_key"'],
    ["name", 'duplicate key value violates unique constraint "school_unit_name_key"'],
  ] as const)("identifies a duplicate %s", async (field, message) => {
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

  it("returns notFound when the query succeeds without updating a unit", async () => {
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
