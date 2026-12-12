# ReadHero 2.0 – instalación

## Qué incorpora esta versión
- Nueva sección Biblioteca integrada en la navegación del estudiante.
- Catálogo inicial de 44 historias (4 por grado de 1.º a 6.º de primaria y 1.º a 5.º de secundaria) y 4 títulos para Lector libre.
- Filtros por género y búsqueda.
- Historias organizadas en tres capítulos, con preguntas de comprensión literal, inferencial y crítica.
- Guardado del último capítulo y de los capítulos completados por estudiante.
- Modalidad Lector libre y cambio de nivel/grado desde la biblioteca.
- Registro automático de cambios de grado/modalidad.
- Panel docente con conteo de capítulos completados.
- Se conserva la autenticación, las cuentas y `student_progress` de la versión anterior.

## Paso obligatorio en Supabase
Antes de probar la nueva biblioteca, abre Supabase → SQL Editor y ejecuta una sola vez:
`supabase/migrations_readhero_2.sql`

La migración crea `student_story_progress` y `grade_history`, añade `reader_mode` y configura políticas RLS. No elimina tablas ni registros anteriores.

## Variables de entorno
Conserva las variables que ya utiliza Render:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

No coloques la `service_role` en el frontend.

## Importante sobre los contenidos
El catálogo contiene 44 fichas de historias y capítulos de borrador generados para habilitar la estructura funcional. Son contenidos iniciales que requieren edición pedagógica y ampliación narrativa antes de presentarlos como colección editorial terminada. Las preguntas son interactivas y permiten comprobar respuestas, pero esta versión todavía no registra un historial analítico detallado de cada respuesta en una tabla separada.

## Compilación
En la carpeta del proyecto:
```bash
npm ci
npm run build
```
Luego publica el proyecto en Render como de costumbre. La compilación no pudo verificarse en este entorno porque `npm ci` no logró descargar todas las dependencias (timeout de red).
