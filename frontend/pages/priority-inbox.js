'use client';

import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  Chip,
  Stack,
  CircularProgress,
  Alert,
  Paper,
  FormControlLabel,
  Checkbox
} from '@mui/material';
import { styled } from '@mui/material/styles';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import NotificationService from '../services/notificationService';
import NotificationCard from '../components/NotificationCard';

const PriorityBox = styled(Box)(({ theme, priority }) => {
  const colors = {
    3: theme.palette.error.light,
    2: theme.palette.warning.light,
    1: theme.palette.info.light
  };
  return {
    backgroundColor: colors[priority] || theme.palette.grey[100],
    padding: theme.spacing(1.5),
    borderRadius: theme.shape.borderRadius,
    marginBottom: theme.spacing(1)
  };
});

export default function PriorityInboxPage() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentID, setStudentID] = useState(1042);
  const [unreadOnly, setUnreadOnly] = useState(false);

  useEffect(() => {
    fetchAndSortNotifications();
  }, [studentID, unreadOnly]);

  const fetchAndSortNotifications = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await NotificationService.getNotificationsByStudent(
        studentID,
        unreadOnly ? false : null
      );
      const sorted = sortByPriority(response.data || []);
      setNotifications(sorted);
    } catch (err) {
      setError('Failed to load notifications');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const sortByPriority = (items) => {
    const weights = { Placement: 3, Result: 2, Event: 1 };
    return items.slice().sort((a, b) => {
      const wa = weights[a.notificationType] || 0;
      const wb = weights[b.notificationType] || 0;
      if (wa !== wb) return wb - wa;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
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

  const getPriorityLabel = (type) => {
    const labels = { Placement: 'HIGH', Result: 'MEDIUM', Event: 'LOW' };
    return labels[type] || 'UNKNOWN';
  };

  const getPriorityColor = (type) => {
    const colors = { Placement: 'error', Result: 'warning', Event: 'info' };
    return colors[type] || 'default';
  };

  const grouped = {
    Placement: notifications.filter(n => n.notificationType === 'Placement'),
    Result: notifications.filter(n => n.notificationType === 'Result'),
    Event: notifications.filter(n => n.notificationType === 'Event')
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          <PriorityHighIcon sx={{ fontSize: 32, color: 'error.main' }} />
          <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
            Priority Inbox
          </Typography>
        </Box>

        <Typography color="textSecondary" sx={{ mb: 3 }}>
          Notifications sorted by importance: Placement (High) → Result (Medium) → Event (Low), then by recency
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: 'center', flexWrap: 'wrap' }}>
          <FormControlLabel
            control={<Checkbox checked={unreadOnly} onChange={(e) => setUnreadOnly(e.target.checked)} />}
            label="Unread Only"
          />
          <Button variant="outlined" onClick={fetchAndSortNotifications}>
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
        <Stack spacing={3}>
          {['Placement', 'Result', 'Event'].map((type) => (
            grouped[type].length > 0 && (
              <Box key={type}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <Chip
                    label={`${type.toUpperCase()} (${grouped[type].length})`}
                    color={getPriorityColor(type)}
                    variant="outlined"
                  />
                </Box>
                <Stack spacing={1.5}>
                  {grouped[type].map((notif) => (
                    <PriorityBox key={notif._id} priority={['Placement', 'Result', 'Event'].indexOf(type) + 1}>
                      <NotificationCard
                        notification={notif}
                        onMarkAsRead={handleMarkAsRead}
                        showPriority={true}
                      />
                    </PriorityBox>
                  ))}
                </Stack>
              </Box>
            )
          ))}
        </Stack>
      )}
    </Container>
  );
}
