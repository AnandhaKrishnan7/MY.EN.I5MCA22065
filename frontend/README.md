# AffordMed Frontend — Stage 7

## Features

- **Notifications Page**: View all, unread, and read notifications with filtering
- **Priority Inbox**: Notifications sorted by type (Placement → Result → Event) then by recency
- **Mark as Read**: Click button to mark individual notifications as read
- **Responsive Design**: Works on desktop and mobile devices
- **Material UI**: Professional UI components

## Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure API

Update `.env.local`:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
REACT_APP_API_URL=http://localhost:3000/api
```

### 3. Ensure Backend is Running

```bash
cd backend
npm run dev
```

Backend should be running on `http://localhost:3000`

### 4. Start Frontend Development Server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Pages

### `/notifications` — All Notifications

- View all notifications for a student
- Filter by: All, Unread, Read
- Shows unread count
- Mark as read functionality
- Responsive cards with badge indicators

### `/priority-inbox` — Priority Inbox

- Sorted by notification type weight:
  - **Placement (HIGH)** — Weight 3 (Red)
  - **Result (MEDIUM)** — Weight 2 (Orange)
  - **Event (LOW)** — Weight 1 (Blue)
- Then sorted by recency (newest first)
- Grouped display by type
- Unread-only filter option
- Visual priority indicators with color coding

## Components

### `NotificationCard`

Displays a single notification with:
- Title and message
- Type badge (Placement/Result/Event)
- Created timestamp
- Status indicator (New/Read)
- Mark as read button
- Student ID reference

### Features:
- Visual indication for unread (left border + New badge)
- Reduced opacity for read notifications
- Smooth transitions
- Responsive layout

## API Integration

All API calls go through `services/notificationService.js`:

```javascript
// Fetch notifications
const result = await NotificationService.getNotificationsByStudent(1042, false);

// Mark as read
await NotificationService.markAsRead(notificationId);

// Get unread count
const count = await NotificationService.getUnreadCount(1042);
```

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### Backend connection failed

- Ensure backend is running on port 3000
- Check `.env.local` API URL
- Verify MongoDB connection

### Missing dependencies

```bash
npm install date-fns
npm install @mui/icons-material
```

### Port already in use

```bash
npm run dev -- -p 3001
```

## Technology Stack

- **Next.js 14** — React framework
- **Material UI 5** — Component library
- **React 18** — UI library
- **date-fns** — Date formatting (optional)

## Performance Optimization

- Next.js automatic code splitting
- Material UI tree-shaking
- Client-side filtering reduces API calls
- Responsive images and lazy loading ready
