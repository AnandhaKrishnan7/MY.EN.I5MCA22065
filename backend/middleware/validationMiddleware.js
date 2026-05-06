const { logger } = require('./loggingMiddleware');

function validateNotification(req, res, next) {
  const { studentID, notificationType } = req.body;

  if (!studentID || typeof studentID !== 'number') {
    logger.info('Validation failed: missing or invalid studentID');
    return res.status(400).json({ success: false, message: 'Invalid studentID' });
  }

  const validTypes = ['Event', 'Result', 'Placement'];
  if (!notificationType || !validTypes.includes(notificationType)) {
    logger.info(`Validation failed: invalid notificationType ${notificationType}`);
    return res.status(400).json({ success: false, message: 'Invalid notificationType' });
  }

  next();
}

module.exports = validateNotification;
