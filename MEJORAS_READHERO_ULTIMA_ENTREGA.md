# ReadHero – mejoras integradas en esta entrega

## Cambios incluidos

1. **Misión Mente curiosa:** deja de depender de los XP. Ahora suma las respuestas correctas registradas en `student_quiz_progress` y marca la misión como completada al alcanzar dos respuestas correctas.
2. **Misión Explorador de historias:** consulta `student_story_progress` y cuenta historias en las que el estudiante completó al menos un capítulo. Ya no utiliza el contador de desafíos de la aventura.
3. **Carga de misiones:** muestra un estado de carga mientras recupera los datos de Supabase para evitar presentar un estado provisional como resultado definitivo. La consulta se vuelve a ejecutar al entrar a Misiones.
4. **Contador de biblioteca:** muestra “Cargando avance…” mientras recupera los capítulos completados y deshabilita temporalmente la apertura de historias durante esa carga.
5. **Objetivo diario:** se retiró el anuncio de “+30 XP” porque en esta base no existía una operación que otorgara esa recompensa. Se conserva el objetivo de lectura sin prometer XP no acreditados.
6. **Insignia Mente brillante:** ahora aplica la condición visual de 10 desafíos completados, en lugar de permanecer bloqueada de forma fija.

## Requisitos de Supabase

Esta versión utiliza las tablas existentes `student_quiz_progress` y `student_story_progress`. Deben estar creadas y sus políticas RLS deben permitir al estudiante consultar sus propios registros. No se ejecutó ninguna operación contra el proyecto Supabase del usuario y no se incluye ninguna clave privada.

No ejecutar `schema.sql` ni volver a ejecutar migraciones antiguas como parte de esta entrega. Si las tablas mencionadas no existen en el proyecto, revisar y aplicar únicamente las migraciones correspondientes que aún no se hayan ejecutado.

## Pendientes que esta entrega NO resuelve

- No incorpora un cronómetro: el código fuente recibido en `readhero(3).zip` no contenía la implementación del cronómetro que se había probado en otra copia.
- No implementa persistencia de rachas ni recompensas diarias idempotentes.
- No migra la acreditación de XP/gemas/vidas a una función segura del servidor. La actualización de `student_progress` desde el cliente sigue requiriendo una revisión de seguridad en Supabase.
- No añade reinicio de historia ni guardado de posición de desplazamiento.
- Los textos de la biblioteca todavía se generan con plantillas y preguntas reutilizadas. No deben considerarse 44 historias completas y diferenciadas; hace falta un trabajo editorial de contenido.
- No corrige automáticamente perfiles antiguos con grado nulo ni modifica datos de estudiantes.

## Validación

Se intentó instalar dependencias con `npm ci` para ejecutar `npm run build`, pero la instalación agotó el tiempo disponible. Por tanto, esta entrega no se declara compilada ni probada en navegador. Ejecutar localmente:

```bash
npm ci
npm run build
npm run dev
```

Revisar especialmente el acceso a Misiones, la actualización de las dos misiones y la carga de los contadores de capítulos.
