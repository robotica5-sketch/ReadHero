import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return Response.json({ error: "Método no permitido." }, { status: 405, headers: corsHeaders });

  try {
    const { full_name, username, password } = await req.json();
    const cleanUsername = String(username ?? "").trim().toLowerCase();
    const cleanName = String(full_name ?? "").trim();

    if (!/^[a-z0-9._-]{4,24}$/.test(cleanUsername)) {
      return Response.json({ error: "El usuario debe tener entre 4 y 24 caracteres: letras, números, punto, guion o guion bajo." }, { status: 400, headers: corsHeaders });
    }
    if (cleanName.length < 3 || cleanName.length > 80) {
      return Response.json({ error: "Escribe tus nombres y apellidos (máximo 80 caracteres)." }, { status: 400, headers: corsHeaders });
    }
    if (typeof password !== "string" || password.length < 8 || password.length > 72) {
      return Response.json({ error: "La contraseña debe tener entre 8 y 72 caracteres." }, { status: 400, headers: corsHeaders });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      return Response.json({ error: "Falta configurar la función de registro en Supabase." }, { status: 500, headers: corsHeaders });
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    // Dirección interna sintácticamente válida. No se envía ningún correo.
    const email = `${cleanUsername}@login.readhero.app`;
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { full_name: cleanName, username: cleanUsername },
    });

    if (error) {
      const message = /already|registered|exists/i.test(error.message)
        ? "Ese nombre de usuario ya está registrado. Elige otro."
        : "No se pudo crear la cuenta. Verifica los datos e inténtalo nuevamente.";
      return Response.json({ error: message }, { status: 409, headers: corsHeaders });
    }

    return Response.json({ ok: true, user_id: data.user.id }, { status: 201, headers: corsHeaders });
  } catch (_error) {
    return Response.json({ error: "No se pudo procesar el registro. Inténtalo nuevamente." }, { status: 400, headers: corsHeaders });
  }
});
