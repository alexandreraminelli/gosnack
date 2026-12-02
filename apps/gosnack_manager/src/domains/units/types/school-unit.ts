import { Database } from "@/core/supabase/supabase";

/**
 * Tipagem para unidades escolares.
 */
export type SchoolUnit = Database["public"]["Tables"]["school_unit"]["Row"];
