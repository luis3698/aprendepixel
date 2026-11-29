## Descripción

Resume qué cambia y por qué.

Relacionado con: #<!-- número del issue -->

## Tipo de cambio

- [ ] Corrección de error
- [ ] Nueva funcionalidad
- [ ] Contenido educativo (cursos, lecciones, preguntas)
- [ ] Cambio en la base de datos (incluye migración)
- [ ] Documentación
- [ ] Refactorización o mantenimiento

## ¿Cómo se probó?

Describe las pruebas realizadas y sus resultados.

- [ ] `npm run typecheck` sin errores
- [ ] `npm test` sin fallos
- [ ] `npm run content:check` sin errores (si cambia contenido)
- [ ] Probado en navegador de escritorio
- [ ] Probado en vista de celular

## Lista de verificación

- [ ] Si cambia el esquema, incluye la migración generada con `npm run db:generate`.
- [ ] No incluye secretos, credenciales ni archivos `.env`.
- [ ] No incluye datos personales reales de estudiantes.
- [ ] Las respuestas correctas no se envían al navegador antes de responder.
- [ ] Es accesible con teclado y respeta `prefers-reduced-motion`.
- [ ] La documentación (README / bitácora) está actualizada si aplica.

## Capturas de pantalla

Si hay cambios visuales, agrega capturas antes y después.
