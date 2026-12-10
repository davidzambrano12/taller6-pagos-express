const test = require('node:test');
const assert = require('node:assert');
const server = require('../src/server');

test('toggle OFF/ON y métricas', async (t) => {
  delete process.env.CONFIGCAT_SDK_KEY;
  await new Promise((r) => server.listen(0, r));
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;
  const pagar = async (monto) => (await fetch(`${base}/pagar?monto=${monto}`, { method: 'POST' })).json();

  process.env.PAGOS_EXPRESS = 'off';
  assert.strictEqual((await pagar(10)).flujo, 'clasico');
  process.env.PAGOS_EXPRESS = 'on';
  assert.strictEqual((await pagar(10)).flujo, 'express');
  await pagar(-1);
  const m = await (await fetch(`${base}/metrics`)).json();
  assert.deepStrictEqual(m.express, { intentos: 2, errores: 1 });
});
