# ReadHero — PMV 0.1

Aplicación web educativa para fomentar la lectura mediante historias, desafíos y recompensas.

## Requisitos
- Node.js 20 o superior
- npm

## Ejecutar localmente
```bash
npm install
npm run dev
```
Vite mostrará la dirección local, normalmente http://localhost:5173.

## Estado de esta primera entrega
- Acceso de demostración con selección de estudiante o docente.
- Panel inicial del estudiante.
- Biblioteca con tres lecturas de muestra.
- Actividad de comprensión con preguntas literal, inferencial y crítica.
- Puntos XP y recompensas locales.
- Panel docente inicial.
- Diseño responsive.

**Importante:** el acceso y el progreso funcionan en modo demostración con almacenamiento local. La conexión con Supabase está preparada en `src/lib/supabase.js`, pero todavía falta implementar autenticación real, tablas, políticas RLS y persistencia de resultados. No utilizar datos personales reales de menores hasta completar esa integración.

## Supabase
1. Crear un proyecto en Supabase.
2. Copiar `.env.example` como `.env`.
3. Completar `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`.
4. Reiniciar Vite.

La configuración por sí sola no convierte todavía el acceso de demostración en autenticación real. Esa integración corresponde al siguiente incremento.

## Publicar en Render
1. Subir el proyecto a un repositorio GitHub.
2. En Render, crear un **Static Site** y conectar el repositorio.
3. Build command: `npm install && npm run build`.
4. Publish directory: `dist`.
5. Agregar las variables de entorno de Supabase cuando se implemente la autenticación.
6. El archivo `render.yaml` incluye la regla rewrite necesaria para React Router.

## Siguiente incremento
- Esquema SQL de perfiles, lecturas, preguntas, intentos y progreso.
- Autenticación Supabase con roles.
- Panel docente con estudiantes vinculados a un aula.
- Persistencia y reportes de resultados.
- Revisión de seguridad y políticas RLS.
