# Política de seguridad

AprendePixel está pensado para niños, niñas y adolescentes, por lo que la seguridad y la privacidad de sus datos son una prioridad.

## Versiones con soporte

El proyecto se encuentra en fase de desarrollo (MVP). Solo la rama principal recibe correcciones de seguridad.

| Versión | Soporte |
|---|---|
| Rama principal (`master`) | ✅ |
| Versiones anteriores | ❌ |

## Cómo reportar una vulnerabilidad

**No abras un Issue público** para reportar problemas de seguridad.

1. Usa el reporte privado de GitHub: pestaña **Security → Report a vulnerability** de este repositorio.
2. Incluye, en la medida de lo posible:
   - Descripción del problema y su impacto potencial.
   - Pasos para reproducirlo (URL, ruta de la API, datos de entrada).
   - Versión o commit afectado.
   - Si existe, una propuesta de corrección.
3. No incluyas datos personales reales de estudiantes en el reporte.

## Qué puedes esperar

- Confirmación de recepción en un plazo de **5 días hábiles**.
- Una evaluación inicial y un plan de corrección en un plazo de **15 días hábiles**.
- Aviso cuando la corrección esté disponible y, si lo deseas, reconocimiento por el hallazgo.

## Pautas para la investigación responsable

- Usa únicamente tu entorno local (`docker compose` + cuentas de prueba). No pruebes contra instancias de terceros.
- No accedas, modifiques ni elimines datos de otras personas.
- No realices pruebas de denegación de servicio, ingeniería social ni spam.
- Da un plazo razonable para corregir el problema antes de divulgarlo públicamente.

## Medidas de seguridad implementadas

- Contraseñas almacenadas con **argon2id**; nunca en texto plano.
- Sesiones con token aleatorio en cookie `HttpOnly` y `SameSite=Lax`; en la base de datos solo se guarda su hash SHA-256.
- Tokens de verificación y recuperación de un solo uso, con vencimiento y almacenados como hash.
- Límite de intentos en inicio de sesión, registro y recuperación de cuenta.
- Protección CSRF basada en el origen de la petición.
- Mensajes de error genéricos para dificultar la enumeración de cuentas.
- Calificación de respuestas exclusivamente en el servidor (las respuestas correctas nunca se envían al navegador antes de responder).
- Rankings con participación voluntaria, alias, privacidad por defecto y umbral mínimo de participantes.
- Secretos fuera del repositorio (`.env` ignorado; solo se versiona `.env.example`).
