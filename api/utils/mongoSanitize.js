const mongoSanitize = require('express-mongo-sanitize');

function sanitizeMongoInput(req, res, next) {
  for (const key of ['body', 'params', 'headers', 'query']) {
    if (req[key]) mongoSanitize.sanitize(req[key]);
  }
  next();
}

module.exports = sanitizeMongoInput;
