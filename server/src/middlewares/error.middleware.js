export function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || 500;

  if (statusCode >= 500) {
    console.error("Server Error:", error);
  }

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? "Something went wrong. Please try again later."
        : error.message,
  });
}