import appEnvs from "@/core/config/env";
import { Database } from "@/core/supabase/supabase";
import { createBrowserClient } from "@supabase/ssr";
import { SupabaseClient } from "@supabase/supabase-js";

/**
 * Cria um cliente Supabase para uso no lado do cliente.
 */
export function createClient(): SupabaseClient {
  return createBrowserClient<Database>(appEnvs.supabase.url, appEnvs.supabase.publishableKey);
}
