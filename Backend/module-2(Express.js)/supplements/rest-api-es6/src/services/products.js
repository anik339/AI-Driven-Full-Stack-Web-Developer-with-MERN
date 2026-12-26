// Data layer: deliberately in memory so lessons do not change MongoDB data.
// MongoDB migration হলে এই layer বদলাবে; controller contract একই রাখুন.
import { randomUUID } from 'node:crypto';

export function createProductStore() {
  const products = [
    { id: 'demo-1', name: 'Keyboard', price: 850, category: 'Electronics' }
  ];
  return {
    list: () => products.map(product => ({ ...product })),
    find: id => products.find(product => product.id === id),
    create(fields) {
      const product = { id: randomUUID(), ...fields };
      products.push(product);
      return product;
    },
    update(id, fields) {
      const product = products.find(item => item.id === id);
      if (!product) return null;
      Object.assign(product, fields);
      return product;
    },
    remove(id) {
      const index = products.findIndex(product => product.id === id);
      if (index === -1) return false;
      products.splice(index, 1);
      return true;
    }
  };
}

// Whitelist: client cannot set id or arbitrary internal properties.
export function validateProduct(body, partial = false) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw Object.assign(new Error('JSON object required'), { status: 400 });
  }
  const keys = ['name', 'price', 'category'];
  const fields = {};
  for (const key of keys) {
    if (partial && !Object.hasOwn(body, key)) continue;
    const value = body[key];
    if (key === 'price') {
      if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
        throw Object.assign(new Error('Price must be a non-negative number'), { status: 400 });
      }
      fields.price = value;
    } else {
      if (typeof value !== 'string' || !value.trim() || value.trim().length > 100) {
        throw Object.assign(new Error(key + ' must be 1-100 characters'), { status: 400 });
      }
      fields[key] = value.trim();
    }
  }
  if (!Object.keys(fields).length) {
    throw Object.assign(new Error('No editable fields'), { status: 400 });
  }
  return fields;
}
