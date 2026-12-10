# ReadHero — piloto con cuentas y seguimiento docente

Aplicación web educativa para fomentar la lectura mediante historias, desafíos y recompensas. Esta versión incorpora autenticación de estudiantes sin pedir correo visible, persistencia de progreso en Supabase y panel docente.

## 1. Configurar Supabase

1. En Supabase, abre **SQL Editor**.
2. Ejecuta el contenido completo de `supabase/schema.sql`.
3. En **Authentication > Providers > Email**, desactiva **Confirm email** para que el registro con identificador interno (sin correo real) pueda iniciar sesión inmediatamente. ReadHero no envía correos: transforma el nombre de usuario en un identificador interno `usuario@login.readhero.app` para utilizar Supabase Auth con contraseña.
4. En **Project Settings > API Keys**, copia la URL del proyecto y la clave **Publishable** (`sb_publishable_...`). No uses `service_role` ni `sb_secret_` en el navegador.

## 2. Crear la cuenta docente

1. Abre ReadHero y crea una cuenta normal con el nombre y usuario que utilizará el docente.
2. En Supabase > SQL Editor, ejecuta lo siguiente, reemplazando el usuario:

```sql
update public.profiles
set role = 'teacher'
where username = 'usuario_docente';
```

3. El docente cierra sesión e inicia sesión nuevamente. Entrará al panel docente.

El registro público crea siempre perfiles `student`; ningún estudiante puede elegir el rol docente desde el formulario.

## 3. Ejecutar localmente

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

## 4. Publicar en Render

En el Static Site agrega estas variables de entorno:

- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

Build command: `npm install && npm run build`

Publish directory: `dist`

Después de guardar las variables, vuelve a desplegar el sitio.

## 5. Qué guarda esta versión

- Registro e inicio de sesión de estudiantes mediante usuario y contraseña (sin pedir correo al estudiante).
- Perfil docente separado, habilitado manualmente por el administrador.
- Datos básicos del perfil.
- XP, gemas, corazones, racha, mundos desbloqueados y desafíos completados.
- Panel docente con total de estudiantes, actividad reciente y progreso resumido.

## 6. Consideraciones para la prueba piloto

- Los usuarios deben elegir contraseñas que no compartan con otras cuentas. No solicites datos sensibles de menores.
- El usuario no puede recuperar su contraseña mediante correo porque no se registra un correo real. Para el piloto, el docente/administrador deberá gestionar los casos de pérdida de acceso.
- La clave Publishable puede estar en el frontend; la protección depende de RLS y de los permisos definidos en `schema.sql`. Nunca publiques claves secretas.
- El panel docente de esta primera integración muestra estudiantes registrados en el proyecto. Antes de ampliar a varios colegios, debe incorporarse la separación por institución y aulas.
- El progreso antiguo que estaba guardado en `localStorage` no se migra automáticamente a Supabase.
