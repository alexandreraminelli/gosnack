import { type Tables, type TablesInsert, type TablesUpdate } from "@/core/supabase/supabase";

/**
 * Tipagem para a entidade unidades escolares.
 */
export type SchoolUnit = Tables<"school_unit">;

/**
 * Tipagem para a inserção de unidades escolares.
 */
export type SchoolUnitInsert = TablesInsert<"school_unit">;

/**
 * Tipagem para atualização de unidades escolares.
 */
export type SchoolUnitUpdate = TablesUpdate<"school_unit">;
