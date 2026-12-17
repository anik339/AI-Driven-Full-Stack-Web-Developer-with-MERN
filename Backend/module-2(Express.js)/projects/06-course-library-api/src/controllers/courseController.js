// Controllers translate HTTP requests into service calls and HTTP responses.
function createCourseController(courseService) {
  return {
    list(req, res) {
      const courses = courseService.list(String(req.query.search || ''));
      res.status(200).json({ count: courses.length, data: courses });
    },
    getOne(req, res) {
      res.status(200).json({ data: courseService.getById(req.params.id) });
    },
    create(req, res) {
      const course = courseService.create(req.body);
      res.status(201).json({ message: 'Course created.', data: course });
    },
    update(req, res) {
      const course = courseService.update(req.params.id, req.body);
      res.status(200).json({ message: 'Course updated.', data: course });
    },
    remove(req, res) {
      courseService.delete(req.params.id);
      res.status(200).json({ message: 'Course deleted.' });
    }
  };
}
module.exports = createCourseController;
