const mongoose = require('mongoose');
const { logger } = require('../middleware/loggingMiddleware');

async function connectMongo() {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('MONGODB_URI is not set');
  }

  mongoose.connection.on('connected', () => {
    logger.info('MongoDB connected successfully');
  });

  mongoose.connection.on('error', (err) => {
    logger.error(`Connection error: ${err.message}`);
  });

  mongoose.connection.on('disconnected', () => {
    logger.info('MongoDB disconnected');
  });

  await mongoose.connect(mongoUri);
}

module.exports = { connectMongo };
