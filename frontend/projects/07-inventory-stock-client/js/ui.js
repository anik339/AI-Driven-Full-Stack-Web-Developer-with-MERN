// Pure display and filter helpers. API text is rendered with textContent, never innerHTML.
const money = new Intl.NumberFormat('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatMoney = value => money.format(Number(value));
export function stockStatus(product) {
  if (!product.active) return 'inactive';
  if (product.stock === 0) return 'out';
  if (product.stock <= 5) return 'low';
  return 'active';
}
export function selectProducts(products, filters) {
  const term = filters.search.trim().toLowerCase();
  const selected = products.filter(p => {
    const state = stockStatus(p);
    return (!term || [p.name, p.sku].some(value => String(value).toLowerCase().includes(term)) )
    && ( !filters.category || p.category === filters.category)
    && ( !filters.status || ( filters.status === 'active' ? p.active : filters.status === 'low' ? state === 'low' || state === 'out' : state === filters.status));
  });
  return selected.sort((a, b) => filters.sort === 'stock' ? a.stock - b.stock : filters.sort === 'price' ? b.price - a.price : a.name.localeCompare(b.name));
}
export function summarize(products) {
  return products.reduce((s, p) => ( {
    count: s.count + 1, units: s.units + p.stock,
    value: s.value + p.price * p.stock,
    low: s.low + Number(p.active && p.stock <= 5)
  }), { count: 0, units: 0, value: 0, low: 0 });
}
function cell(text, className = '') {
  const td = document.createElement('td');
  td.className = className;
  td.textContent = text;
  return td;
}
export function renderRows(tbody, products) {
  const fragment = document.createDocumentFragment();
  const labels = { active: 'In stock', inactive: 'Inactive', low: 'Low stock', out: 'Out of stock' };
  for (const p of products) {
    const tr = document.createElement('tr'), product = cell('');
    const name = document.createElement('span'), sku = document.createElement('span');
    name.className = 'product-name';
    name.textContent = p.name;
    sku.className = 'sku';
    sku.textContent = p.sku;
    product.append(name, sku);
    const state = stockStatus(p), status = cell(''), badge = document.createElement('span');
    badge.className = 'status-pill';
    badge.dataset.status = state;
    badge.textContent = labels[state];
    status.append(badge);
    const actions = cell(''), group = document.createElement('div');
    group.className = 'row-actions';
    for (const [action, label] of [['edit', 'Edit'], ['stock', 'Stock'], ['delete', 'Delete']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.action = action;
      button.dataset.id = p._id;
      button.textContent = label;
      button.className = action;
      button.setAttribute('aria-label', label + ' ' + p.name);
      group.append(button);
    }
    actions.append(group);
    tr.append(product, cell(p.category), cell(formatMoney(p.price), 'number'), cell(p.stock, 'number'), status, actions);
    fragment.append(tr);
  }
  tbody.replaceChildren(fragment);
}
// Protect text cells from spreadsheet formula injection when exporting a CSV.
function csvCell(value) {
  let text = String(value ?? '');
  if (/^[\s]*[=+\-@]/.test(text) || /^[\t\r\n]/.test(text)) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
export function makeCSV(products) {
  const rows = [['SKU', 'Name', 'Category', 'Price (BDT)', 'Stock', 'Active'], ...products.map(p => [p.sku, p.name, p.category, p.price, p.stock, p.active])];
  return rows.map(row => row.map(csvCell).join(',')).join('\r\n');
}
