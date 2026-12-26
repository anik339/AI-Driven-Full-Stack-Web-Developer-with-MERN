// CSR: the browser fetches JSON and creates DOM nodes after page load.
const status = document.querySelector('#status');
status.textContent = 'Loading products...';
try {
  const response = await fetch('/api/products');
  if (!response.ok) throw new Error('Request failed');
  const { data } = await response.json();
  const list = document.querySelector('#products');
  for (const product of data) {
    const li = document.createElement('li');
    // textContent keeps product text from being interpreted as HTML.
    li.textContent = product.name;
    list.append(li);
  }
  status.textContent = data.length ? '' : 'No products found.';
} catch {
  status.textContent = 'Unable to load products';
}
