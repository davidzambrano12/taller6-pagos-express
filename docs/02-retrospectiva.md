# Retrospectiva: flujo, pipeline y TBD (datos del caso de ejemplo)

## Revisión obligatoria
- CI: rojo por un test flaky (veces: _por medir_)
- Deploy: promedio _por medir_; 1 fallo de health check de 11 min con rollback manual
- Integraciones a main: 4 en el sprint
- Ramas de más de 1 día: una de 4 días
- Toggles: 3 con más de 45 días
- Lead time: _por medir_; el valor aún no llega (9 días en main, OFF)

## Tablero (copiar a Miro)
- 🟢 Pagos Express se integró protegido; el rollback funcionó
- 🟡 Pocas integraciones, toggles sin limpiar, sin métricas
- 🔴 Test flaky, deploy fallido, anuncio de "ya está listo" sin liberar

## Acciones (máximo 3)
| Acción | Responsable | Fecha |
|---|---|---|
| Arreglar o aislar el test flaky | _Dev_ | _fecha_ |
| Métricas de conversión y error de pagos | _Dev + PO_ | antes de activar |
| Eliminar los 3 toggles viejos | _Dev_ | fin del sprint |
