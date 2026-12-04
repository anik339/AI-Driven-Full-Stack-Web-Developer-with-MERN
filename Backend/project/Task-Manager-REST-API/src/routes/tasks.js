const { Router } = require('express');
const { tasksController } = require('../controllers/tasks-controller');

function taskRoutes(repository) {
  const router = Router();
  const controller = tasksController(repository);
  router.get('/', controller.list);
  // IMPORTANT: fixed path /stats must come BEFORE dynamic /:id.
  router.get('/stats', controller.stats);
  router.get('/:id', controller.getOne);
  router.post('/', controller.create);
  router.patch('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
module.exports = { taskRoutes };
