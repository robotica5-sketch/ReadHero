# ReadHero — piloto con cuentas y seguimiento docente

Aplicación web educativa para fomentar la lectura mediante historias, desafíos y recompensas. Esta versión incorpora autenticación de estudiantes sin pedir correo visible, persistencia de progreso en Supabase y panel docente.

## 1. Configurar Supabase

1. En Supabase, abre **SQL Editor**.
2. Ejecuta el contenido completo de `supabase/schema.sql`.
3. Despliega la función segura de registro indicada abajo. Los estudiantes no necesitan escribir un correo: la función crea la cuenta con un identificador interno y confirma la cuenta desde el servidor, sin enviar correos.
4. En **Project Settings > API Keys**, copia la URL del proyecto y la clave **Publishable** (`sb_publishable_...`). No uses `service_role` ni `sb_secret_` en el navegador.

## 2. Desplegar el registro sin correo

La creación de cuentas se realiza en una Edge Function para no exponer la clave `service_role` en el navegador.

1. Instala e inicia sesión en Supabase CLI.
2. Desde la carpeta del proyecto, vincula el proyecto: `supabase link --project-ref icokniqihbvsitaqldxi`.
3. Despliega la función: `supabase functions deploy register-student`.
4. La función utiliza `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY` del entorno de Supabase. No copies la clave `service_role` a Render ni al frontend.

La función crea siempre usuarios con rol `student`; el trigger SQL crea su perfil y su progreso inicial.

## 3. Crear la cuenta docente

1. Abre ReadHero y crea una cuenta normal con el nombre y usuario que utilizará el docente.
2. En Supabase > SQL Editor, ejecuta lo siguiente, reemplazando el usuario:

```sql
update public.profiles
set role = 'teacher'
where username = 'usuario_docente';
```

3. El docente cierra sesión e inicia sesión nuevamente. Entrará al panel docente.

El registro público crea siempre perfiles `student`; ningún estudiante puede elegir el rol docente desde el formulario.

## 4. Ejecutar localmente

Requiere Node.js 20 o superior.

```bash
npm install
cp .env.example .env
```

Completa `.env` con:

```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_TU_CLAVE
```

Luego ejecuta:

```bash
npm run dev
```

## 5. Publicar en Render

En el Static Site agrega estas variables de entorno:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Build command: `npm install && npm run build`

Publish directory: `dist`

Después de guardar las variables, vuelve a desplegar el sitio.

## 6. Qué guarda esta versión

- Registro de estudiantes mediante Edge Function segura e inicio de sesión con usuario y contraseña (sin pedir correo al estudiante).
- Perfil docente separado, habilitado manualmente por el administrador.
- Datos básicos del perfil.
- XP, gemas, corazones, racha, mundos desbloqueados y desafíos completados.
- Panel docente con total de estudiantes, actividad reciente y progreso resumido.

## 7. Consideraciones para la prueba piloto

- Los usuarios deben elegir contraseñas que no compartan con otras cuentas. No solicites datos sensibles de menores.
- El usuario no puede recuperar su contraseña mediante correo porque no se registra un correo real. Para el piloto, el docente/administrador deberá gestionar los casos de pérdida de acceso.
- La clave Publishable puede estar en el frontend; la protección depende de RLS y de los permisos definidos en `schema.sql`. Nunca publiques claves secretas.
- El panel docente de esta primera integración muestra estudiantes registrados en el proyecto. Antes de ampliar a varios colegios, debe incorporarse la separación por institución y aulas.
- El progreso antiguo que estaba guardado en `localStorage` no se migra automáticamente a Supabase.

## Actualización: nivel educativo (Primaria / Secundaria)

Esta versión agrega al registro la selección de nivel educativo y grado/año. El perfil guarda `education_level` (`primary` o `secondary`) y `school_grade` (1-6 en primaria; 1-5 en secundaria). El panel docente muestra ambos campos. El estudiante recibe desafíos distintos según su nivel: los relatos actuales de primaria y dos relatos originales de mayor complejidad para secundaria son una primera biblioteca de prueba, no una biblioteca completa por capítulos.

### Pasos para actualizar el proyecto ya conectado

1. En Supabase > SQL Editor, ejecutar una sola vez el archivo `supabase/migrations_add_education_level.sql`. No volver a ejecutar `schema.sql`.
2. En Supabase > Edge Functions > `register-student`, reemplazar el contenido por `supabase/functions/register-student/index.ts` de este proyecto y desplegar/guardar la nueva versión. Mantener configurado el secreto `SUPABASE_SERVICE_ROLE_KEY` en los secretos de la función; nunca ponerlo en Render ni en el frontend.
3. Copiar los archivos actualizados de este proyecto sobre el repositorio ReadHero local, sin reemplazar `.env` ni subirlo a GitHub.
4. Ejecutar `npm install` y `npm run build`; si compila, hacer commit y push a `main`. Render publicará el frontend.

Las cuentas ya existentes conservan su acceso y progreso. Como fueron creadas antes de guardar el nivel, sus campos quedarán vacíos y el panel mostrará `Sin definir` hasta asignarles nivel y grado desde SQL o permitir su actualización mediante una futura función docente.
