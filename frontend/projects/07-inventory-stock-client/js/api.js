// Network layer: the local server forwards these calls to the existing Express API.
const ROOT = '/api/products';

// Central HTTP boundary: change request/response handling here, not in every click handler.
async function request(path = '', options = {}) {
  let response;
  try {
    response = await fetch(ROOT + path, {
      ...options,
      headers: options.body ? { 'Content-Type': 'application/json' } : {},
      signal: AbortSignal.timeout(10000)
    });
  } catch {
    throw new Error('Cannot connect to the inventory server. Start the backend and refresh.');
  }
  if (response.status === 204) return null;
  const result = await response.json().catch (() => ( {}));
  if (!response.ok) throw new Error(result.message || 'Request failed (' + response.status + ')');
  return result.data;
}

const idPath = id => '/' + encodeURIComponent(id);
export const api = {
  list: () => request(),
  lowStock: () => request('/low-stock?threshold=5'),
  create: product => request('', { method: 'POST', body: JSON.stringify(product) }),
  update: (id, data) => request(idPath(id), { method: 'PATCH', body: JSON.stringify(data) }),
  adjust: (id, change) => request(idPath(id) + '/stock', { method: 'PATCH', body: JSON.stringify({ change }) }),
  remove: id => request(idPath(id), { method: 'DELETE' })
};
