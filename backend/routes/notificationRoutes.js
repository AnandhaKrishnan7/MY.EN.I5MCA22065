const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const validateNotification = require('../middleware/validationMiddleware');

// GET all notifications for a student
router.get('/student/:studentID', notificationController.getNotificationsByStudent);

// GET unread count for a student
router.get('/student/:studentID/unread-count', notificationController.getUnreadCount);

// GET single notification by ID
router.get('/:id', notificationController.getNotificationById);

// POST create new notification
router.post('/', validateNotification, notificationController.createNotification);

// PUT mark notification as read
router.put('/:id/read', notificationController.markNotificationAsRead);

module.exports = router;
