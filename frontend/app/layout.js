'use client';

import { AppBar, Toolbar, Container, Box, Button, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import NotificationsIcon from '@mui/icons-material/Notifications';
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';

export default function RootLayout({ children }) {
  const pathname = usePathname();

  return (
    <html lang="en">
      <body>
        <AppBar position="static" sx={{ mb: 3 }}>
          <Toolbar>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
              <NotificationsIcon />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                AffordMed Notifications
              </Typography>
            </Box>
            <Button
              color="inherit"
              component={Link}
              href="/notifications"
              startIcon={<NotificationsIcon />}
              sx={{
                backgroundColor: pathname === '/notifications' ? 'rgba(255,255,255,0.2)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              All Notifications
            </Button>
            <Button
              color="inherit"
              component={Link}
              href="/priority-inbox"
              startIcon={<PriorityHighIcon />}
              sx={{
                backgroundColor: pathname === '/priority-inbox' ? 'rgba(255,255,255,0.2)' : 'transparent',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' }
              }}
            >
              Priority Inbox
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="lg">
          {children}
        </Container>
      </body>
    </html>
  );
}
