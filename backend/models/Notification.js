const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  studentID: { type: Number, required: true, index: true },
  title: { type: String, default: '' },
  message: { type: String, default: '' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  notificationType: { type: String, enum: ['Event', 'Result', 'Placement'], required: true }
});

// Compound index for optimal query performance
NotificationSchema.index({ studentID: 1, isRead: 1, createdAt: -1 });

module.exports = mongoose.model('Notification', NotificationSchema);
