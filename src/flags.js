let client;

async function pagosExpressActivo(userId, email) {
  const key = process.env.CONFIGCAT_SDK_KEY;
  // Sin SDK key (local/CI) se usa una variable de entorno; por defecto OFF
  if (!key) return process.env.PAGOS_EXPRESS === 'on';
  const configcat = require('configcat-node');
  client ??= configcat.getClient(key, configcat.PollingMode.AutoPoll, { pollIntervalSeconds: 30 });
  return client.getValueAsync('pagosExpressV1', false, new configcat.User(userId, email));
}

module.exports = { pagosExpressActivo };
