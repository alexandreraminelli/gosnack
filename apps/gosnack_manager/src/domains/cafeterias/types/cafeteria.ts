import { type Tables, type TablesInsert, type TablesUpdate } from "@/core/supabase/supabase";

/**
 * Tipagem de uma entidade lanchonete.
 */
export type Cafeteria = Tables<"cafeteria">;

/**
 * Tipagem para inserção de lanchonetes.
 */
export type CafeteriaInsert = TablesInsert<"cafeteria">;

/**
 * Tipagem para atualização de lanchonetes.
 */
export type CafeteriaUpdate = TablesUpdate<"cafeteria">;
