// Controller: keeps the visible UI in sync with the API and handles all events.
import { api } from './api.js';
import { formatMoney, selectProducts, summarize, renderRows, makeCSV } from './ui.js';
const $ = id => document.getElementById(id);
// Single UI state: API data is authoritative; visible rows are derived using filters.
const state = { products: [], visible: [], connected: false, loading: false, selected: null };
const filters = ['search', 'category', 'status', 'sort'];
const productForm = $('product-form'), stockForm = $('stock-form'), deleteForm = $('delete-form');
function notice(message = '', type = 'success') {
  $('notice').hidden = !message;
  $('notice').textContent = message;
  $('notice').dataset.type = type;
}
function error(id, message = '') {
  $(id).hidden = !message;
  $(id).textContent = message;
}
function connection(status, message) {
  $('connection').dataset.state = status;
  $('connection').textContent = message;
}
// Recompute filtered rows and summary from current state. UI filter বদলাতে এখানে দেখুন।
function render() {
  const values = Object.fromEntries(filters.map(id => [id, $(id).value]));
  state.visible = selectProducts(state.products, values);
  renderRows($('products'), state.visible);
  const summary = summarize(state.products);
  $('total').textContent = state.connected ? summary.count : '—';
  $('units').textContent = state.connected ? summary.units : '—';
  $('low').textContent = state.connected ? summary.low : '—';
  $('value').textContent = state.connected ? '৳' + formatMoney(summary.value) : '—';
  $('result-count').textContent = state.loading ? 'Loading products…' : !state.connected ? 'Inventory unavailable' : state.visible.length + ' of ' + state.products.length + ' products';
  $('empty').hidden = state.loading || state.visible.length > 0;
  $('empty').textContent = !state.connected ? 'Start the inventory API, then click Refresh.' : 'No matching products. Try a different filter or add a product.';
  $('export').disabled = !state.connected || !state.visible.length;
  $('add-product').disabled = !state.connected || state.loading;
}
// Refresh data from the API; finally re-enables controls even when the network fails.
async function load(message = '') {
  if (state.loading) return;
  state.loading = true;
  $('refresh').disabled = true;
  connection('loading', 'Loading…');
  notice();
  render();
  try {
    const products = await api.list();
    if (!Array.isArray(products)) throw new Error('Unexpected API response.');
    state.products = products;
    const oldCategory = $('category').value;
    const categories = [...new Set(products.map(p => p.category))].sort();
    $('category').replaceChildren(new Option('All categories', ''), ...categories.map(c => new Option(c, c)));
    if (categories.includes(oldCategory)) $('category').value = oldCategory;
    state.connected = true;
    connection('online', 'API connected');
    $('updated').textContent = 'Updated ' + new Date().toLocaleTimeString();
    if (message) notice(message);
  } catch (err) {
    state.connected = false;
    state.products = [];
    connection('offline', 'API offline');
    notice(message ? message + ' Refresh failed: ' + err.message : err.message, 'error');
  } finally {
    state.loading = false;
    $('refresh').disabled = false;
    render();
  }
}
// The same form supports add and edit; SKU and stock are read-only during edit.
function openProduct(product = null) {
  state.selected = product;
  productForm.reset();
  error('product-error');
  $('product-title').textContent = product ? 'Edit product' : 'Add product';
  productForm.elements.sku.disabled = Boolean(product);
  productForm.elements.stock.disabled = Boolean(product);
  $('stock-field').hidden = Boolean(product);
  $('active-field').hidden = !product;
  if (product) {
    for (const key of ['sku', 'name', 'category', 'price', 'stock', 'active']) productForm.elements[key].value = String(product[key]);
  }
  $('product-dialog').showModal();
}
function openAction(action, product) {
  if (action === 'edit') return openProduct(product);
  state.selected = product;
  if (action === 'stock') {
    stockForm.reset();
    error('stock-error');
    $('stock-product').textContent = product.name + ' · current stock: ' + product.stock;
    $('stock-dialog').showModal();
  } else if (action === 'delete') {
    error('delete-error');
    $('delete-product').textContent = product.name + ' (' + product.sku + ')';
    $('delete-dialog').showModal();
  }
}
// Disable repeat submissions while the request runs; show errors in the active dialog.
async function submit(form, errorId, task, message) {
  const button = form.querySelector('button[type=submit]');
  if (button.disabled) return;
  error(errorId);
  button.disabled = true;
  const closeButtons = form.querySelectorAll('[data-close]');
  closeButtons.forEach(b => b.disabled = true);
  try {
    await task();
    form.closest('dialog').close();
    await load(message);
  }
  catch (err) {
    error(errorId, err.message);
  }
  finally {
    button.disabled = false;
    closeButtons.forEach(b => b.disabled = false);
  }
}
productForm.addEventListener('submit', e => {
  e.preventDefault();
  const f = productForm.elements;
  const body = { name: f.name.value.trim(), category: f.category.value.trim(), price: Number(f.price.value) };
  if (!body.name || !body.category || !Number.isFinite(body.price) || body.price < 0) return error('product-error', 'Enter a valid name, category and price.');
  const selected = state.selected;
  if (!selected) {
    body.sku = f.sku.value.trim().toUpperCase();
    body.stock = Number(f.stock.value);
    if (!body.sku || !Number.isSafeInteger(body.stock) || body.stock < 0) return error('product-error', 'Enter a SKU and whole-number opening stock.');
  } else body.active = f.active.value === 'true';
  submit(productForm, 'product-error', () => selected ? api.update(selected._id, body) : api.create(body), selected ? 'Product updated.' : 'Product created.');
});
stockForm.addEventListener('submit', e => {
  e.preventDefault();
  const quantity = Number(stockForm.elements.quantity.value), direction = Number(stockForm.elements.direction.value), selected = state.selected;
  if (!Number.isSafeInteger(quantity) || quantity <= 0) return error('stock-error', 'Enter a positive whole number.');
  submit(stockForm, 'stock-error', () => api.adjust(selected._id, quantity * direction), 'Stock updated.');
});
deleteForm.addEventListener('submit', e => {
  e.preventDefault();
  const selected = state.selected;
  submit(deleteForm, 'delete-error', () => api.remove(selected._id), 'Product deleted.');
});
$('products').addEventListener('click', e => {
  const button = e.target.closest('button[data-action]');
  if (!button || !state.connected || state.loading) return;
  const product = state.products.find(p => p._id === button.dataset.id);
  if (product) openAction(button.dataset.action, product);
});
document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
document.querySelectorAll('dialog').forEach(dialog => dialog.addEventListener('cancel', e => {
  if (dialog.querySelector('button[type=submit]').disabled) e.preventDefault();
}));
filters.forEach(id => $(id).addEventListener(id === 'search' ? 'input' : 'change', render));
$('clear').addEventListener('click', () => {
  ['search', 'category', 'status'].forEach(id => $(id).value = '');
  $('sort').value = 'name';
  render();
});
$('add-product').addEventListener('click', () => openProduct());
$('refresh').addEventListener('click', () => load());
$('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob(['\uFEFF', makeCSV(state.visible)], {type: 'text/csv;charset=utf-8'}));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'inventory.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
load();
