// Repository layer: controllers/services do not need to know where data is stored.
const { randomUUID } = require('node:crypto');

class CourseRepository {
  constructor(initialCourses) {
    // Each app instance gets its own array, which keeps tests independent.
    this.courses = initialCourses || [
      {
        id: 'course-html',
        title: 'HTML Foundations',
        instructor: 'Course Team',
        level: 'Beginner',
        description: 'Semantic structure and accessible forms.',
        imageUrl: null
      },
      {
        id: 'course-css',
        title: 'CSS and Responsive Design',
        instructor: 'Course Team',
        level: 'Beginner',
        description: 'Layouts, Flexbox, Grid and responsive styling.',
        imageUrl: null
      },
      {
        id: 'course-express',
        title: 'Express REST API',
        instructor: 'Course Team',
        level: 'Intermediate',
        description: 'Routes, middleware and request handling.',
        imageUrl: null
      }
    ];
  }

  findAll(searchTerm = '') {
    const normalized = searchTerm.trim().toLowerCase();
    if (!normalized) return [...this.courses];
    return this.courses.filter((course) =>
      `${course.title} ${course.instructor} ${course.level}`.toLowerCase().includes(normalized)
    );
  }

  findById(id) {
    return this.courses.find((course) => course.id === id) || null;
  }

  create(courseData) {
    const course = { id: randomUUID(), ...courseData };
    this.courses.push(course);
    return course;
  }

  update(id, changes) {
    const course = this.findById(id);
    if (!course) return null;
    Object.assign(course, changes);
    return course;
  }

  delete(id) {
    const index = this.courses.findIndex((course) => course.id === id);
    if (index === -1) return false;
    this.courses.splice(index, 1);
    return true;
  }
}

module.exports = CourseRepository;
