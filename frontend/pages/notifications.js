'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Box,
  Typography,
  Button,
  Chip,
  Stack,
  CircularProgress,
  Alert
} from '@mui/material';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import NotificationService from '../services/notificationService';
import NotificationCard from '../components/NotificationCard';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentID, setStudentID] = useState(1042);
  const [filterRead, setFilterRead] = useState(null);

  useEffect(() => {
    fetchNotifications();
  }, [studentID, filterRead]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await NotificationService.getNotificationsByStudent(
        studentID,
        filterRead
      );
      setNotifications(response.data || []);
    } catch (err) {
      setError('Failed to load notifications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await NotificationService.markAsRead(id);
      setNotifications(
        notifications.map(n => n._id === id ? { ...n, isRead: true } : n)
      );
    } catch (err) {
      setError('Failed to mark notification as read');
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
          📬 Your Notifications
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 3, flexWrap: 'wrap' }}>
          <Chip
            label={`Unread: ${unreadCount}`}
            color={unreadCount > 0 ? 'error' : 'default'}
            variant="outlined"
          />
          <Button
            variant={filterRead === null ? 'contained' : 'outlined'}
            onClick={() => setFilterRead(null)}
          >
            All ({notifications.length})
          </Button>
          <Button
            variant={filterRead === false ? 'contained' : 'outlined'}
            onClick={() => setFilterRead(false)}
          >
            Unread
          </Button>
          <Button
            variant={filterRead === true ? 'contained' : 'outlined'}
            onClick={() => setFilterRead(true)}
          >
            Read
          </Button>
          <Button
            variant="outlined"
            startIcon={<MarkEmailReadIcon />}
            onClick={fetchNotifications}
          >
            Refresh
          </Button>
        </Stack>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Paper sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="textSecondary">No notifications</Typography>
        </Paper>
      ) : (
        <Stack spacing={2}>
          {notifications.map((notif) => (
            <NotificationCard
              key={notif._id}
              notification={notif}
              onMarkAsRead={handleMarkAsRead}
            />
          ))}
        </Stack>
      )}
    </Container>
  );
}
