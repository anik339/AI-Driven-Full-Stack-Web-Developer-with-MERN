const { HttpError } = require('../utils/http-error');
const { validateTask, parseListQuery } = require('../utils/validation');

// Controllers handle HTTP status and delegate actual data operations to repository.
function tasksController(repository) {
  return {
    list: async (req, res) => res.json(await repository.list(parseListQuery(req.query))),
    stats: async (req, res) => res.json({ data: await repository.stats() }),
    getOne: async (req, res) => {
      const task = await repository.findById(req.params.id);
      if (!task) throw new HttpError(404, 'TASK_NOT_FOUND', 'Task not found.');
      res.json({ data: task });
    },
    create: async (req, res) => {
      const task = await repository.create(validateTask(req.body));
      // HTTP 201 = created. Location header contains the new resource URL.
      res.status(201).location(`/api/tasks/${task.id}`).json({ data: task, message: 'Task created successfully.' });
    },
    update: async (req, res) => {
      const fields = validateTask(req.body, { partial: true });
      const task = await repository.update(req.params.id, fields);
      if (!task) throw new HttpError(404, 'TASK_NOT_FOUND', 'Task not found.');
      res.json({ data: task, message: 'Task updated successfully.' });
    },
    remove: async (req, res) => {
      const deleted = await repository.remove(req.params.id);
      if (!deleted) throw new HttpError(404, 'TASK_NOT_FOUND', 'Task not found.');
      res.status(204).end(); // 204 = success, intentionally no response body.
    }
  };
}
module.exports = { tasksController };
