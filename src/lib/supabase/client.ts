import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Cliente público do Supabase.
 * Retorna null enquanto o projeto ainda não foi criado ou as variáveis
 * não foram configuradas, para a fase 1 rodar sem conta externa.
 */
export function createSupabaseBrowserClient(): SupabaseClient | null {
  if (!url || !anonKey) return null;
  return createClient(url, anonKey);
}
