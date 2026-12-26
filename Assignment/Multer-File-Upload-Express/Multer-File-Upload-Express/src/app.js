// Application setup — middleware এবং routes-এর order এখানে।
const path = require("node:path");
const express = require("express");
const uploadRoutes = require("./routes/upload.routes");
const { uploadDirectory } = require("./config/multer");
const uploadErrorHandler = require("./middleware/upload-error-handler");

const app = express();
const publicDirectory = path.resolve(__dirname, "../public");

app.disable("x-powered-by");
app.use(express.json({ limit: "10kb" }));
app.use(express.static(publicDirectory));
app.use("/uploads", express.static(uploadDirectory, { dotfiles: "deny", index: false }));

app.get("/api/health", (_request, response) => {
  response.status(200).json({
    success: true,
    message: "Multer File Upload API is running.",
  });
});

app.use("/api/upload", uploadRoutes);

app.use((request, response) => {
  response.status(404).json({
    success: false,
    message: `Route not found: ${request.method} ${request.originalUrl}`,
  });
});

app.use(uploadErrorHandler);

module.exports = app;
