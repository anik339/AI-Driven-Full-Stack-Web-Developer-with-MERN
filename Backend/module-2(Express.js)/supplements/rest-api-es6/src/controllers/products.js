import { validateProduct } from '../services/products.js';

// Controller translates HTTP into business operations; no port or DB setup here.
export function productController(store) {
  const notFound = res => res.status(404).json({ error: 'Product not found' });
  return {
    list(req, res) {
      res.json({ data: store.list() });
    },
    get(req, res) {
      const product = store.find(req.params.id);
      return product ? res.json({ data: product }) : notFound(res);
    },
    create(req, res) {
      // Validate before mutating anything.
      const product = store.create(validateProduct(req.body));
      res.location('/api/products/' + product.id).status(201).json({ data: product });
    },
    update(req, res) {
      const product = store.update(req.params.id, validateProduct(req.body, true));
      return product ? res.json({ data: product }) : notFound(res);
    },
    remove(req, res) {
      return store.remove(req.params.id) ? res.status(204).end() : notFound(res);
    }
  };
}
