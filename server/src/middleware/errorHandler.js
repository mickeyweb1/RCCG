export function notFoundHandler(req, res, next) {
  const error = new Error(`Route not found: ${req.originalUrl}`)
  error.statusCode = 404

  next(error)
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error)
  }

  console.error(error)

  const statusCode = error.statusCode || 500

  res.status(statusCode).json({
    success: false,
    message:
      statusCode >= 500
        ? 'An internal server error occurred.'
        : error.message,
  })
}