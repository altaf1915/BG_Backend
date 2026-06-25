export function notFound(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error);
}

export function errorHandler(error, req, res, next) {
  if (error.name === "MulterError") {
    const message = error.code === "LIMIT_FILE_SIZE" ? "Image file is too large" : error.message;
    return res.status(400).json({ message });
  }

  const status = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(status).json({
    message: error.message || "Server error",
    stack: process.env.NODE_ENV === "production" ? undefined : error.stack
  });
}
