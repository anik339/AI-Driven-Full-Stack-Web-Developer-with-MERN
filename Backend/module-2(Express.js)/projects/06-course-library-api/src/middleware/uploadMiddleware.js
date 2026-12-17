// Multer configuration is isolated so upload rules are easy to review and test.
const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const multer = require('multer');

const acceptedMimeTypes = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

function createUploadMiddleware({ uploadDirectory, maxFileSizeBytes }) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
  const storage = multer.diskStorage({
    destination: (_req, _file, callback) => callback(null, uploadDirectory),
    filename: (_req, file, callback) => callback(null, `${randomUUID()}${acceptedMimeTypes[file.mimetype]}`)
  });

  const upload = multer({
    storage,
    limits: { fileSize: maxFileSizeBytes, files: 1 },
    fileFilter: (_req, file, callback) => {
      const expectedExtension = acceptedMimeTypes[file.mimetype];
      const suppliedExtension = path.extname(file.originalname).toLowerCase();
      if (!expectedExtension || suppliedExtension !== expectedExtension) {
        const error = new Error('Upload a matching JPG, PNG or WEBP image.');
        error.statusCode = 415;
        return callback(error);
      }
      callback(null, true);
    }
  });

  return upload.single('file');
}

module.exports = createUploadMiddleware;
