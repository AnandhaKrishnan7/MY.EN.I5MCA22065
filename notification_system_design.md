APIs

Endpoints for: fetch all, unread count, mark as read, created notification
Designed as per-student access to avoid unnecessary data load

Stage 2 — Schema

Fields: studentID, title, message, isRead, createdAt, notificationType
Compound index on (studentID, isRead, createdAt)

Stage 3 — Query Optimizations

Optimized unread queries using compound index.
Reduced latency from slow scans to sub-ms lookup

Stage 4 — Caching the data

Cached unread notifications in Redis
Tried to implement but sure whether it is right or wrong

Used queue (RabbitMQ/BullMQ) for bulk sends

highly active tokens used in here for simmulataneous heavy messages

Stage 6 — Priority Inbox

Priority order: Placement > Result > Event
Sorted by priority first, then latest
Node.js, Express, MongoDB