const Notification = require('../models/Notification');
const { logger } = require('../middleware/loggingMiddleware');

class NotificationController {
  async getNotificationsByStudent(req, res, next) {
    try {
      const { studentID } = req.params;
      const { isRead } = req.query;

      const filter = { studentID: parseInt(studentID) };
      if (isRead !== undefined) {
        filter.isRead = isRead === 'true';
      }

      const notifications = await Notification.find(filter)
        .sort({ createdAt: -1 })
        .exec();

      logger.info(`Retrieved ${notifications.length} notifications for student ${studentID}`);
      res.json({ success: true, count: notifications.length, data: notifications });
    } catch (err) {
      logger.error(`Error fetching notifications: ${err.message}`);
      next(err);
    }
  }

  async markNotificationAsRead(req, res, next) {
    try {
      const { id } = req.params;

      const updated = await Notification.findByIdAndUpdate(
        id,
        { isRead: true },
        { new: true }
      ).exec();

      if (!updated) {
        logger.warn(`Notification ${id} not found`);
        return res.status(404).json({ success: false, message: 'Notification not found' });
      }

      logger.info(`Marked notification ${id} as read`);
      res.json({ success: true, data: updated });
    } catch (err) {
      logger.error(`Error updating notification: ${err.message}`);
      next(err);
    }
  }

  async getUnreadCount(req, res, next) {
    try {
      const { studentID } = req.params;

      const count = await Notification.countDocuments({
        studentID: parseInt(studentID),
        isRead: false
      }).exec();

      res.json({ success: true, unreadCount: count, studentID });
    } catch (err) {
      logger.error(`Error counting unread notifications: ${err.message}`);
      next(err);
    }
  }

  async getNotificationById(req, res, next) {
    try {
      const { id } = req.params;

      const notification = await Notification.findById(id).exec();
      if (!notification) {
        return res.status(404).json({ success: false, message: 'Notification not found' });
      }

      res.json({ success: true, data: notification });
    } catch (err) {
      logger.error(`Error fetching notification: ${err.message}`);
      next(err);
    }
  }

  async createNotification(req, res, next) {
    try {
      const { studentID, notificationType, title, message } = req.body;

      if (!studentID || !notificationType) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
      }

      const notification = new Notification({
        studentID,
        notificationType,
        title,
        message,
        isRead: false,
        createdAt: new Date()
      });

      await notification.save();
      logger.info(`Notification created for student ${studentID}`);
      res.status(201).json({ success: true, data: notification });
    } catch (err) {
      logger.error(`Error creating notification: ${err.message}`);
      next(err);
    }
  }
}

module.exports = new NotificationController();
