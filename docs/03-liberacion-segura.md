# Política de liberación segura

## Decisión del caso
No activar el 20 % el viernes a ciegas. Se activa primero para usuarios internos.
El PO comunica a Negocio: "está integrado, aún no liberado".

## Condiciones para pasar de interno a usuarios reales
- Causa del fallo de health check identificada
- CI estable y métricas visibles
- Responsable disponible para apagar el toggle

## Etapas (umbrales propuestos, a acordar)
1. Interno (24 h): regla en ConfigCat por email del equipo
2. 5 % (24 h)
3. 20 % (48 h)
4. 100 %, y borrar el toggle en máximo 2 semanas

## Métricas y rollback
- Apagar el toggle si los errores express superan 2 %, o superan al clásico en 1 punto, o falla `/health`
- Avanzar solo si no se cumple lo anterior y la conversión no baja
- Evitar activar un viernes si nadie observa el fin de semana

## Observación 24-48 h
Revisar `/metrics` y los logs de Render a la 1 h, 4 h, 24 h y 48 h. Anotar responsable.
`/metrics` se reinicia en cada deploy: anotar los valores en cada revisión.
