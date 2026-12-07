const errorhandlingmiddleware = (error, req, res, next) => {
   console.log("hi")
  res.status(error.statusCode || 500).json({
    
    success: false,
    message: error.message || "Server Error"
  });
};

module.exports = errorhandlingmiddleware;