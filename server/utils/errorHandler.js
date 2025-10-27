const errorHandler = (err, req, res, next) => {
    // Log the error for development
    console.error(err.stack.red);
  
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';
    let errors = [];
  
    // Handle different error types
    if (err.name === 'ValidationError') {
      statusCode = 400;
      message = 'Validation failed';
      errors = Object.values(err.errors).map(e => ({
        field: e.path,
        message: e.message
      }));
    } else if (err.name === 'CastError') {
      statusCode = 404;
      message = `Resource not found with id of ${err.value}`;
    } else if (err.code === 11000) {
      statusCode = 400;
      message = 'Duplicate field value entered';
      errors = [{
        field: Object.keys(err.keyPattern)[0],
        message: `${Object.keys(err.keyPattern)[0]} must be unique`
      }];
    } else if (err.name === 'JsonWebTokenError') {
      statusCode = 401;
      message = 'Not authorized';
    }
  
    res.status(statusCode).json({
      success: false,
      message,
      errors,
      stack: process.env.NODE_ENV === 'production' ? undefined : err.stack
    });
  };
  
  export default errorHandler;