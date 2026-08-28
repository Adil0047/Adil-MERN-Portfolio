export function notFound(request, response) {
  response.status(404).json({ message: `Route not found: ${request.method} ${request.path}` });
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error);

  if (error.name === "ValidationError") {
    return response.status(422).json({ message: "Database validation failed" });
  }
  if (error.name === "CastError") {
    return response.status(400).json({ message: "Invalid resource identifier" });
  }
  if (["JsonWebTokenError", "TokenExpiredError"].includes(error.name)) {
    return response.status(401).json({ message: "Your admin session is invalid or expired" });
  }
  if (error.code === 11000) {
    return response.status(409).json({ message: "A record with that value already exists" });
  }

  const status = error.status || 500;
  const message = status === 500 && process.env.NODE_ENV === "production"
    ? "An unexpected server error occurred"
    : error.message;
  return response.status(status).json({ message });
}
