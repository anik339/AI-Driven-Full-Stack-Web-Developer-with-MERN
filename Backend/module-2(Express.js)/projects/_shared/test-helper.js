// Node >=18 has global fetch() and built-in node:test. No additional test library.
async function withServer(createApp, fn) {
  const app = createApp({memory: true});
  const server = await new Promise((resolve, reject) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
    s.once('error', reject);
  });
  const request = async(method, url, body) => {
    const base =`http://127.0.0.1:${server.address().port}`;
    const response = await fetch(base + url, {
      method,
      redirect: 'manual',
      ...(body === undefined?{}: {headers: {'content-type': 'application/json'}, body: JSON.stringify(body)})
    });
    const text = await response.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = text;
    }
    return {status: response.status, body: json, headers: response.headers};
  };
  try {
    await fn(request);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
}
module.exports = {withServer};
