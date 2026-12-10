import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const hasSupabase = Boolean(url && key && url.startsWith('https://'));
export const supabase = hasSupabase ? createClient(url, key) : null;

// Supabase Auth admite email/contraseña. La interfaz pide solo usuario;
// se transforma en un identificador interno no destinado a recibir correos.
export function usernameEmail(username) {
  return `${username.toLowerCase()}@login.readhero.app`;
}
