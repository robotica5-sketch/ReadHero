# ReadHero — actualización de guardado de cuestionarios

Esta actualización corrige la pérdida de respuestas parciales al cerrar sesión o recargar la plataforma.

## 1. Actualizar el proyecto

Reemplaza los archivos del proyecto por los incluidos en este paquete, conservando tu archivo `.env` si lo tienes configurado. No publiques ni compartas las claves de Supabase.

## 2. Ejecutar la migración de Supabase

1. Abre tu proyecto en Supabase.
2. Entra a **SQL Editor**.
3. Abre el archivo `supabase/migration_student_quiz_progress.sql`.
4. Copia y ejecuta el contenido una sola vez.

Esta migración crea `student_quiz_progress` y sus políticas RLS. No borra cuentas, lecturas ni avances anteriores. No vuelvas a ejecutar `schema.sql` ni las migraciones anteriores de ReadHero 2.0.

## 3. Qué cambia

- Un cuestionario pendiente conserva las respuestas seleccionadas y permite continuar.
- Un cuestionario comprobado muestra las selecciones, la corrección y la retroalimentación al volver a abrirlo.
- Un capítulo completado ya no presenta el cuestionario como si estuviera en blanco ni permite volver a generar recompensas. Muestra el resultado guardado y ofrece un repaso opcional.
- Si un capítulo fue completado antes de esta función y no existen respuestas individuales guardadas, ReadHero informa esa limitación y permite consultar únicamente las respuestas correctas; no inventa las selecciones anteriores.

- Cada selección de respuesta se guarda automáticamente.
- Al volver a abrir la historia y el capítulo, ReadHero recupera las alternativas seleccionadas.
- Si el cuestionario ya fue comprobado, recupera también el resultado y la retroalimentación.
- Al completar el capítulo, se marca el cuestionario como completado.
- Los registros quedan asociados al usuario, historia y capítulo.

## 4. Prueba recomendada

Usa una cuenta ficticia:

1. Abre una historia y selecciona una o dos respuestas.
2. Espera a que termine el aviso de guardado.
3. Cierra sesión e ingresa nuevamente.
4. Abre la misma historia y capítulo.
5. Confirma que las selecciones anteriores siguen marcadas.
6. Responde lo que falta, comprueba y completa el capítulo.
7. Vuelve a entrar y verifica que se conserve el resultado.

La interfaz actual muestra las preguntas de un capítulo juntas; por ello se recuperan las selecciones de todas las preguntas y el estado del cuestionario, no una pantalla secuencial de pregunta por pregunta.

## 5. Importante

La migración debe ejecutarse antes de desplegar esta versión. Si no se ejecuta, la interfaz mostrará un aviso de que no pudo guardar o recuperar el cuestionario. Las recompensas siguen usando el mecanismo existente de ReadHero; esta actualización evita volver a presentar las respuestas en blanco, pero no reemplaza una auditoría de seguridad del sistema de recompensas.
