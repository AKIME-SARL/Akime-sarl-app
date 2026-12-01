function getSafeMongoErrorName(error) {
  const name = typeof error?.name === 'string' ? error.name : '';
  return /^(Mongo|Mongoose)[A-Za-z]+Error$/.test(name) ? name : 'DatabaseError';
}

function createSafeMongoConnectionError() {
  const error = new Error('Database connection failed. Check the database configuration and network connectivity.');
  error.name = 'DatabaseConnectionError';
  return error;
}

function logSafeMongoError(context, error) {
  console.error(`${context} (${getSafeMongoErrorName(error)}). Connection details are redacted.`);
}

module.exports = {
  createSafeMongoConnectionError,
  getSafeMongoErrorName,
  logSafeMongoError
};
