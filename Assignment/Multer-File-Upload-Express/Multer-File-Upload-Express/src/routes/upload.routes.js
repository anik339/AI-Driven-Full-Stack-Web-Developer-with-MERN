// Upload route — request এর file handling flow এখানে।
const express = require("express");
const { upload, MAX_FILES } = require("../config/multer");

const router = express.Router();

function createFileResponse(file) {
  return {
    originalName: file.originalname,
    storedName: file.filename,
    mimeType: file.mimetype,
    sizeBytes: file.size,
    url: `/uploads/${encodeURIComponent(file.filename)}`,
  };
}

router.post("/single", upload.single("file"), (request, response) => {
  if (!request.file) {
    return response.status(400).json({
      success: false,
      message: 'Choose one file before submitting. Field name: "file".',
    });
  }

  return response.status(201).json({
    success: true,
    message: "Your file was uploaded successfully.",
    files: [createFileResponse(request.file)],
  });
});

router.post("/multiple", upload.array("files", MAX_FILES), (request, response) => {
  if (!request.files || request.files.length === 0) {
    return response.status(400).json({
      success: false,
      message: 'Choose at least one file. Field name: "files".',
    });
  }

  return response.status(201).json({
    success: true,
    message: `${request.files.length} file(s) uploaded successfully.`,
    files: request.files.map(createFileResponse),
  });
});

module.exports = router;
