// Upload error mapping — middleware errors থেকে HTTP response তৈরি হয়।
const multer = require("multer");
const { MAX_FILES } = require("../config/multer");

function uploadErrorHandler(error, _request, response, next) {
  if (response.headersSent) return next(error);

  if (error instanceof multer.MulterError) {
    const messages = {
      LIMIT_FILE_SIZE: "A file is too large. The maximum size is 5 MB per file.",
      LIMIT_FILE_COUNT: `You can upload a maximum of ${MAX_FILES} files at once.`,
      LIMIT_UNEXPECTED_FILE: 'Unexpected field. Use "file" for single upload or "files" for multiple upload.',
    };
    const statusCode = error.code === "LIMIT_FILE_SIZE" ? 413 : 400;

    return response.status(statusCode).json({
      success: false,
      message: messages[error.code] || error.message,
    });
  }

  if (error.message?.startsWith("Unsupported file type")) {
    return response.status(400).json({ success: false, message: error.message });
  }

  console.error("Unexpected application error:", error);
  return response.status(500).json({
    success: false,
    message: "An unexpected server error occurred. Please try again.",
  });
}

module.exports = uploadErrorHandler;
