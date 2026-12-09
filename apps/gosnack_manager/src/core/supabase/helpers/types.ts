import { Database } from "@/core/supabase/supabase";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Tipo especial de `SupabaseClient` com a tipagem do schema do banco de dados.
 */
export type TypedSupabaseClient = SupabaseClient<Database>;
