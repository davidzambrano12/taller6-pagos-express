# Taller 6: Pagos Express

## Probar en local
    npm install
    PAGOS_EXPRESS=on npm start
    curl -X POST "http://localhost:3000/pagar?monto=100&user=u1"

## Conectar servicios
1. ConfigCat: crear el flag booleano con key `pagosExpressV1` (el `pagos-express-v1` del caso), en OFF.
2. Render: New > Blueprint, elegir este repo y pegar `CONFIGCAT_SDK_KEY`.

## Playbook (para la versión 3.0)
- [Sprint Review](docs/01-sprint-review.md)
- [Retrospectiva](docs/02-retrospectiva.md)
- [Liberación segura](docs/03-liberacion-segura.md)

## Pendiente del equipo
- [ ] Hacer la demo y registrar el feedback
- [ ] Retro en Miro con responsables
- [ ] Activar el toggle y verificar en Render
- [ ] Revisar el checklist de Fase 1
- [ ] Frase final de cada integrante
