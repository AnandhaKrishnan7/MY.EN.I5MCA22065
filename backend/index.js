require('dotenv').config();
const express = require('express');
const loggingMiddleware = require('./middleware/loggingMiddleware');
const { connectMongo } = require('./database/mongo');
const { logger } = require('./middleware/loggingMiddleware');
const notificationRoutes = require('./routes/notificationRoutes');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(loggingMiddleware);

// API routes
app.use('/api/notifications', notificationRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  logger.error(err.message || 'Unhandled server error');
  res.status(500).json({ message: 'Internal Server Error' });
});

async function startServer() {
  try {
    await connectMongo();

    app.listen(port, () => {
        logger.info(`Server running on port ${port}`);
    });
  } catch (err) {
      logger.error(err.message || 'Failed to start server');
    process.exit(1);
  }
}

startServer();
