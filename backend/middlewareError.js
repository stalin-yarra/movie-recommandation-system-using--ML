const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "CastError") {
    return res.status(400).json({
      success: false,
      message: "Invalid movie id"
    });
  }

  res.status(500).json({
    success: false,
    message: "Server error",
    error: err.message
  });
};

module.exports = errorHandler;
