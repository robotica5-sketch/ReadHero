import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://readhero.onrender.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const json = (body: Record<string, unknown>, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Método no permitido." }, 405);

  try {
    const { full_name, username, password, education_level, school_grade } = await req.json();
    const cleanUsername = String(username ?? "").trim().toLowerCase();
    const cleanName = String(full_name ?? "").trim();
    const grade = Number(school_grade);

    if (!/^[a-z0-9._-]{4,24}$/.test(cleanUsername)) {
      return json({ error: "El usuario debe tener entre 4 y 24 caracteres." }, 400);
    }
    if (cleanName.length < 3 || cleanName.length > 80) {
      return json({ error: "Escribe tus nombres y apellidos." }, 400);
    }
    if (typeof password !== "string" || password.length < 8 || password.length > 72) {
      return json({ error: "La contraseña debe tener entre 8 y 72 caracteres." }, 400);
    }
    if (education_level !== "primary" && education_level !== "secondary") {
      return json({ error: "Selecciona Primaria o Secundaria." }, 400);
    }
    const maxGrade = education_level === "primary" ? 6 : 5;
    if (!Number.isInteger(grade) || grade < 1 || grade > maxGrade) {
      return json({ error: "Selecciona un grado o año válido." }, 400);
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceRoleKey) {
      return json({ error: "Falta configurar el acceso seguro de Supabase." }, 500);
    }

    const admin = createClient(supabaseUrl, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    // Identificador interno de Auth; el estudiante no necesita ni recibe un correo.
    const email = `${cleanUsername}@login.readhero.app`;
    const { data, error } = await admin.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name: cleanName,
        username: cleanUsername,
        education_level,
        school_grade: grade,
      },
    });

    if (error) {
      const duplicate = /already|registered|exists/i.test(error.message);
      return json({ error: duplicate ? "Ese nombre de usuario ya está registrado. Elige otro." : "No se pudo crear la cuenta. Verifica los datos e inténtalo nuevamente." }, duplicate ? 409 : 400);
    }

    return json({ ok: true, user_id: data.user.id }, 201);
  } catch (error) {
    console.error("Error en register-student:", error);
    return json({ error: "No se pudo procesar el registro. Inténtalo nuevamente." }, 400);
  }
});
