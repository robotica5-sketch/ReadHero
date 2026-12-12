# ReadHero – mejoras de lectura

## Cambios incluidos

1. **Misión «Mente curiosa»**: el avance se calcula a partir de la suma de respuestas correctas registradas en los cuestionarios comprobados del estudiante. Se completa al alcanzar dos respuestas correctas.
2. **Contador de capítulos**: la biblioteca muestra un estado de carga mientras recupera el progreso desde `student_story_progress`. Si la consulta falla, informa que el avance no está disponible en vez de mostrar temporalmente `0/3`.
3. **Cronómetro de lectura**: aparece dentro del lector de historias. Inicia al abrir una historia, permite pausar y continuar, y acumula tiempo por estudiante e historia. No cuenta cuando la pestaña no está visible. El tiempo se conserva en el almacenamiento local del navegador; no requiere migración de Supabase y no se sincroniza entre dispositivos.
4. Se conserva la versión de `Library.jsx` que incluye el guardado y recuperación de cuestionarios, resultados y repaso.

## Instalación

1. Descomprimir el ZIP.
2. Mantener las variables de entorno existentes; no reemplazar `.env` con credenciales nuevas.
3. Ejecutar `npm ci`.
4. Ejecutar `npm run build`.
5. Probar en entorno de desarrollo antes de publicar en Render.

## Supabase

No se agregan tablas, columnas, políticas ni migraciones. Las mejoras usan las tablas existentes `student_quiz_progress` y `student_story_progress`.

## Nota de validación

La compilación no pudo completarse en el entorno de preparación porque la instalación de dependencias quedó incompleta por timeout y faltó el binario opcional de Rollup para Linux. Ejecutar `npm ci` y `npm run build` en el entorno local antes de desplegar. No se modificaron datos de Supabase.
