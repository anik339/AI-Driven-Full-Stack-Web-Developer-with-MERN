// Service layer: validation and course rules live here, not in route definitions.
const AppError = require('../errors/AppError');
const allowedLevels = ['Beginner', 'Intermediate', 'Advanced'];
const allowedFields = ['title', 'instructor', 'level', 'description', 'imageUrl'];

function validateText(value, fieldName, minLength, maxLength, required = true) {
  if (value === undefined && !required) return undefined;
  if (typeof value !== 'string') throw new AppError(`${fieldName} must be text.`, 400);
  const cleanValue = value.trim();
  if (required && cleanValue.length < minLength) {
    throw new AppError(`${fieldName} must contain at least ${minLength} characters.`, 400);
  }
  if (cleanValue.length > maxLength) {
    throw new AppError(`${fieldName} must not exceed ${maxLength} characters.`, 400);
  }
  return cleanValue;
}

function validateImageUrl(value) {
  if (value === '' || value === null || value === undefined) return null;
  const imageUrl = validateText(value, 'imageUrl', 1, 300);
  if (!imageUrl.startsWith('/uploads/')) {
    throw new AppError('imageUrl must be a path returned by the upload endpoint.', 400);
  }
  return imageUrl;
}

function createCourseService(repository) {
  return {
    list(searchTerm) {
      return repository.findAll(searchTerm || '');
    },
    getById(id) {
      const course = repository.findById(id);
      if (!course) throw new AppError('Course not found.', 404);
      return course;
    },
    create(payload) {
      const title = validateText(payload?.title, 'title', 3, 100);
      const instructor = validateText(payload?.instructor, 'instructor', 2, 80);
      const level = payload?.level || 'Beginner';
      if (!allowedLevels.includes(level)) throw new AppError('level must be Beginner, Intermediate or Advanced.', 400);
      const description = validateText(payload?.description ?? '', 'description', 0, 500, false) ?? '';
      const imageUrl = validateImageUrl(payload?.imageUrl ?? '');
      return repository.create({ title, instructor, level, description, imageUrl });
    },
    update(id, payload) {
      if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
        throw new AppError('Request body must be a JSON object.', 400);
      }
      const keys = Object.keys(payload);
      if (keys.length === 0) throw new AppError('Provide at least one field to update.', 400);
      if (keys.some((key) => !allowedFields.includes(key))) {
        throw new AppError('Only title, instructor, level, description and imageUrl can be updated.', 400);
      }
      const changes = {};
      if ('title' in payload) changes.title = validateText(payload.title, 'title', 3, 100);
      if ('instructor' in payload) changes.instructor = validateText(payload.instructor, 'instructor', 2, 80);
      if ('level' in payload) {
        if (!allowedLevels.includes(payload.level)) throw new AppError('Invalid course level.', 400);
        changes.level = payload.level;
      }
      if ('description' in payload) changes.description = validateText(payload.description, 'description', 0, 500);
      if ('imageUrl' in payload) changes.imageUrl = validateImageUrl(payload.imageUrl);
      const updated = repository.update(id, changes);
      if (!updated) throw new AppError('Course not found.', 404);
      return updated;
    },
    delete(id) {
      if (!repository.delete(id)) throw new AppError('Course not found.', 404);
    }
  };
}

module.exports = createCourseService;
