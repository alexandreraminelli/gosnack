import { type Tables, type TablesInsert, type TablesUpdate } from "@/core/supabase/supabase";

/**
 * Tipagem de uma entidade lanchonete.
 */
export type Cafeteria = Tables<"cafeteria">;

/**
 * Lanchonete com o nome da unidade escolar associada.
 */
export type CafeteriaWithUnitName = Cafeteria & { unit: { name: string } };

/**
 * Tipagem para inserção de lanchonetes.
 */
export type CafeteriaInsert = TablesInsert<"cafeteria">;

/**
 * Tipagem para atualização de lanchonetes.
 */
export type CafeteriaUpdate = TablesUpdate<"cafeteria">;
