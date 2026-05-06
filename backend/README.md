# AffordMed Notification System — Backend Setup

## Project Structure

```
backend/
├── controllers/          # Business logic
│   └── notificationController.js
├── middleware/          # Request/response handlers
│   ├── loggingMiddleware.js
│   └── validationMiddleware.js
├── models/             # Data schemas
│   └── Notification.js
├── routes/             # API routes
│   └── notificationRoutes.js
├── utils/              # Utility functions
│   └── logger.js
├── database/           # Database configuration
│   └── mongo.js
├── .env                # Environment variables
├── index.js            # Application entry point
└── package.json        # Dependencies
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

This installs:
- `express` — web framework
- `mongoose` — MongoDB ODM
- `dotenv` — environment configuration
- `nodemon` — development auto-reload

### 2. Configure MongoDB

Create or update `.env` in the `backend/` folder:

```env
MONGODB_URI=mongodb://localhost:27017/affordmed
PORT=3000
```

#### Option A: Local MongoDB

```bash
# Create data directory
mkdir -p d:\affordmed\data\db

# Start MongoDB
mongod --dbpath "d:\affordmed\data\db"
```

#### Option B: MongoDB Atlas (Cloud)

1. Create a free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and generate a connection string
3. Update `.env`:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/affordmed
PORT=3000
```

### 3. Start Development Server

```bash
npm run dev
```

Expected output:

```
[nodemon] starting `node index.js`
2026-05-06T15:03:08.704Z [INFO] MongoDB connected successfully
2026-05-06T15:03:08.804Z [INFO] Server running on port 3000
```

### 4. Verify Server

```bash
# Health check
curl http://localhost:3000/health

# Response
{"status":"ok","timestamp":"2026-05-06T15:03:08.704Z"}
```

## API Endpoints

### Get Student Notifications

```bash
GET /api/notifications/student/1042
```

### Get Unread Notifications

```bash
GET /api/notifications/student/1042?isRead=false
```

### Get Unread Count

```bash
GET /api/notifications/student/1042/unread-count
```

### Create Notification

```bash
POST /api/notifications
Content-Type: application/json

{
  "studentID": 1042,
  "title": "Placement Results",
  "message": "Your placement status has been updated",
  "notificationType": "Placement"
}
```

### Mark as Read

```bash
PUT /api/notifications/507f1f77bcf86cd799439011/read
```

## Logging

All operations are logged to `logs/app.log`:

```
2026-05-06T15:03:08.704Z [INFO] MongoDB connected successfully
2026-05-06T15:03:08.804Z [INFO] Server running on port 3000
2026-05-06T15:03:12.501Z [INFO] Retrieved 5 notifications for student 1042
2026-05-06T15:03:15.302Z [INFO] Marked notification 507f1f77bcf86cd799439011 as read
```

## Development Workflow

### Making Changes

1. Edit files in `backend/`
2. `nodemon` automatically restarts the server
3. Check `logs/app.log` for errors

### Adding New Routes

1. Create controller method in `controllers/`
2. Add route in `routes/notificationRoutes.js`
3. Add validation middleware if needed

### Database Queries

See `controllers/notificationController.js` for MongoDB query patterns using Mongoose.

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| MONGODB_URI | Yes | — | MongoDB connection string |
| PORT | No | 3000 | Server port |

## Troubleshooting

### Port Already in Use

```bash
# Find and kill process on port 3000
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# Or use different port
$env:PORT=3001
npm run dev
```

### MongoDB Connection Failed

- Verify MongoDB is running: `mongod --dbpath "d:\affordmed\data\db"`
- Check `.env` has correct `MONGODB_URI`
- For Atlas: ensure IP whitelist includes your machine

### No Logs Appearing

- Check `logs/` directory exists
- Verify `backend/utils/logger.js` is not throwing errors
- Check file permissions on `logs/app.log`

## Production Deployment

For production deployment:

1. Use `npm start` instead of `npm run dev`
2. Set `NODE_ENV=production`
3. Use MongoDB Atlas or managed MongoDB service
4. Implement HTTPS with reverse proxy (nginx/Apache)
5. Add process manager (PM2) for crash recovery
6. Implement Redis caching for high-traffic scenarios

## Performance Optimization

- Index on `studentID, isRead, createdAt` is crucial
- Implement Redis caching for unread counts
- Use pagination for large result sets (not currently implemented)
- Monitor query performance with MongoDB profiler

## Next Steps

- Implement WebSocket support for real-time notifications
- Add batch notification endpoint for mass messaging
- Implement Redis caching layer
- Add unit and integration tests
- Deploy to staging environment
