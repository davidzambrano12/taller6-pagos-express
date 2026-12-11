const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { pagosExpressActivo } = require('./flags');

// Métricas en memoria: se reinician con cada deploy
const metricas = { clasico: { intentos: 0, errores: 0 }, express: { intentos: 0, errores: 0 } };

function responder(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const userId = url.searchParams.get('user') || 'anonimo';
  const email = url.searchParams.get('email') || undefined;
  try {
    if (url.pathname === '/health') return responder(res, 200, { status: 'ok' });
    if (url.pathname === '/reservas') {
      const html = fs.readFileSync(path.join(__dirname, '../public/reservas.html'));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      return res.end(html);
    }
    if (url.pathname === '/metrics') return responder(res, 200, metricas);
    if (url.pathname === '/pagar' && req.method === 'POST') {
      const flujo = (await pagosExpressActivo(userId, email)) ? 'express' : 'clasico';
      metricas[flujo].intentos++;
      const monto = Number(url.searchParams.get('monto'));
      if (!(monto > 0)) {
        metricas[flujo].errores++;
        return responder(res, 400, { flujo, error: 'monto inválido' });
      }
      // Pago simulado
      return responder(res, 200, { flujo, monto, pasos: flujo === 'express' ? 1 : 3 });
    }
    responder(res, 404, { error: 'no encontrado' });
  } catch (e) {
    console.error(e);
    responder(res, 500, { error: 'error interno' });
  }
});

if (require.main === module) server.listen(process.env.PORT || 3000);
module.exports = server;