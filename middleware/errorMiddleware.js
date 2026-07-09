const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Validation Error
  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message,
    });
  }

  // Invalid ObjectId
  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid ID",
    });
  }

  res.status(err.statusCode || 500).json({
    message: err.message || "Server Error",
  });
};

module.exports = errorHandler;