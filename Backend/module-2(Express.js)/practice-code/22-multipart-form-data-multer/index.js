// Lesson 22: Multipart Form Data and File Uploads with Multer
// Run from Backend/: npm run express:lesson:22
const express = require('express');
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const { randomUUID } = require('node:crypto');

const app = express();
const uploadDirectory = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadDirectory, { recursive: true }); // Create the folder if it does not exist.

// Accept a small set of image types. MIME + extension checks are a first filter,
// not proof that a file's binary contents are safe.
const allowedTypes = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp'
};

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDirectory),
  filename: (_req, file, callback) => {
    const extension = allowedTypes[file.mimetype];
    callback(null, `${randomUUID()}${extension}`); // Never trust a client-supplied filename.
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024, files: 1 }, // 2 MB and one file per request.
  fileFilter: (_req, file, callback) => {
    const expectedExtension = allowedTypes[file.mimetype];
    const actualExtension = path.extname(file.originalname).toLowerCase();
    if (!expectedExtension || actualExtension !== expectedExtension) {
      return callback(new Error('Only matching JPG, PNG, or WEBP image files are accepted.'));
    }
    callback(null, true);
  }
});

app.use('/uploads', express.static(uploadDirectory)); // Serve only the upload folder.
app.get('/', (_req, res) => res.json({ message: 'Send multipart/form-data to POST /api/upload.' }));

// The HTML/Postman field name must be exactly "file" because upload.single('file') expects it.
app.post('/api/upload', upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose a file in the file field.' });
  res.status(201).json({
    message: 'File uploaded successfully.',
    file: {
      originalName: req.file.originalname,
      storedName: req.file.filename,
      mimeType: req.file.mimetype,
      sizeInBytes: req.file.size,
      url: `/uploads/${req.file.filename}`
    }
  });
});

// Multer errors and file-filter errors are forwarded to this error handler.
app.use((error, _req, res, _next) => {
  const status = error instanceof multer.MulterError ? 400 : 415;
  res.status(status).json({ message: error.message || 'Upload failed.' });
});

if (require.main === module) {
  const port = Number(process.env.PORT) || 4322;
  app.listen(port, () => console.log(`Multer lesson: http://localhost:${port}`));
}
module.exports = app;
