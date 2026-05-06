// Notification API service for frontend integration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

class NotificationService {
  static async getNotificationsByStudent(studentID, isRead = null) {
    const params = new URLSearchParams();
    if (isRead !== null) {
      params.append('isRead', isRead);
    }
    const url = `${API_BASE_URL}/notifications/student/${studentID}?${params}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch notifications');
    return response.json();
  }

  static async getUnreadCount(studentID) {
    const url = `${API_BASE_URL}/notifications/student/${studentID}/unread-count`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch unread count');
    return response.json();
  }

  static async getNotificationById(id) {
    const url = `${API_BASE_URL}/notifications/${id}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch notification');
    return response.json();
  }

  static async createNotification(studentID, notificationType, title, message) {
    const payload = { studentID, notificationType, title, message };
    const response = await fetch(`${API_BASE_URL}/notifications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) throw new Error('Failed to create notification');
    return response.json();
  }

  static async markAsRead(id) {
    const url = `${API_BASE_URL}/notifications/${id}/read`;
    const response = await fetch(url, { method: 'PUT' });
    if (!response.ok) throw new Error('Failed to update notification');
    return response.json();
  }

  static async getHealthStatus() {
    const response = await fetch(`${API_BASE_URL.replace('/api', '')}/health`);
    if (!response.ok) throw new Error('Backend not available');
    return response.json();
  }
}

export default NotificationService;
