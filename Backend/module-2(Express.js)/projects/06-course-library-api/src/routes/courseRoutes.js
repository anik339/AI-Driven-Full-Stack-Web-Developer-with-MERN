// Route layer: map URL + HTTP method to a controller method.
const express = require('express');
const createCourseService = require('../services/courseService');
const createCourseController = require('../controllers/courseController');

function createCourseRoutes(repository) {
  const router = express.Router();
  const controller = createCourseController(createCourseService(repository));
  router.get('/', controller.list);
  router.get('/:id', controller.getOne);
  router.post('/', controller.create);
  router.patch('/:id', controller.update);
  router.delete('/:id', controller.remove);
  return router;
}
module.exports = createCourseRoutes;
