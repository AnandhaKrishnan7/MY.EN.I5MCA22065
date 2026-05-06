'use client';

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  Stack
} from '@mui/material';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import { format } from 'date-fns';

export default function NotificationCard({ notification, onMarkAsRead, showPriority = false }) {
  const typeColors = {
    Placement: 'error',
    Result: 'warning',
    Event: 'info'
  };

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
    } catch {
      return dateString;
    }
  };

  return (
    <Card
      sx={{
        opacity: notification.isRead ? 0.7 : 1,
        borderLeft: notification.isRead ? 'none' : '4px solid',
        borderLeftColor: notification.isRead ? 'transparent' : 'primary.main',
        transition: 'all 0.3s ease'
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
          <Box>
            <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
              <Chip
                label={notification.notificationType}
                color={typeColors[notification.notificationType] || 'default'}
                size="small"
                variant={notification.isRead ? 'outlined' : 'filled'}
              />
              {!notification.isRead && (
                <Chip label="New" color="primary" size="small" />
              )}
            </Stack>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {notification.title || 'Untitled'}
            </Typography>
          </Box>
          <Typography variant="caption" color="textSecondary">
            {formatDate(notification.createdAt)}
          </Typography>
        </Box>

        <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
          {notification.message || 'No description provided'}
        </Typography>

        <Typography variant="caption" color="textSecondary" sx={{ display: 'block', mt: 2 }}>
          Student ID: {notification.studentID}
        </Typography>
      </CardContent>

      {!notification.isRead && (
        <CardActions>
          <Button
            size="small"
            startIcon={<MarkEmailReadIcon />}
            color="primary"
            onClick={() => onMarkAsRead(notification._id)}
          >
            Mark as Read
          </Button>
        </CardActions>
      )}
    </Card>
  );
}
