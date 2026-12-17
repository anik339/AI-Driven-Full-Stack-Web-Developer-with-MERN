// Upload controller returns safe metadata; it never exposes the server's disk path.
function uploadOne(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: 'Choose an image in the multipart field named "file".' });
  }
  res.status(201).json({
    message: 'Image uploaded.',
    file: {
      originalName: req.file.originalname,
      fileName: req.file.filename,
      mimeType: req.file.mimetype,
      sizeInBytes: req.file.size,
      url: `/uploads/${req.file.filename}`
    }
  });
}
module.exports = { uploadOne };
