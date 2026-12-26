import { Router } from 'express';
import { productController } from '../controllers/products.js';

// Route table: noun-based URI + HTTP method expresses the action.
export function productRoutes(store) {
  const router = Router();
  const controller = productController(store);
  router.get('/', controller.list);
  router.get('/:id', controller.get);
  router.post('/', controller.create);
  router.patch('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
