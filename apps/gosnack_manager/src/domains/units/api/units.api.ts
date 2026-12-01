import { Database } from "@/core/supabase/supabase";
import { CreateUnitInput } from "@/domains/units/schemas/create-unit-schema";
import { SupabaseClient } from "@supabase/supabase-js";

/* Supabase Client ---------------------------------------------------------- */
type Client = SupabaseClient<Database>;

/* Create Unit -------------------------------------------------------------- */

/**
 * Tipagem do resultado da operação de criação de unidade.
 * - Se a operação for bem-sucedida, retorna o ID da unidade criada.
 * - Se houver erro, retorna o campo que causou o erro e o código do erro.
 */
export type CreateUnitResult = { ok: true; id: string } | { ok: false; field?: "name" | "address"; code: "duplicate" | "unknown" };

/**
 * Cria uma nova unidade no banco de dados.
 */
export async function createUnit(supabase: Client, input: CreateUnitInput): Promise<CreateUnitResult> {
  // Executar inserção no Supabase
  const { data, error } = await supabase.from("school_unit").insert(input).select("id").single();

  // Verificar se houve erro
  if (error) {
    // TODO(Error): Mapear erros do Postgres para códigos de erro amigáveis
    if (error.code === "23505") {
      const field = error.message.includes("address") ? "address" : "name";
      return { ok: false, field, code: "duplicate" };
    }
    return { ok: false, code: "unknown" };
  }
  return { ok: true, id: data.id };
}
