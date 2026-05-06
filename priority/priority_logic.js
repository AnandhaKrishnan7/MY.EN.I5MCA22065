const fs = require('fs');
const path = require('path');
const { info, error } = require('../backend/utils/logger');

const SOURCE_URL = 'http://20.207.122.201/evaluation-service/notifications';

const WEIGHTS = { Placement: 3, Result: 2, Event: 1 };

async function fetchNotifications() {
  const res = await fetch(SOURCE_URL, { method: 'GET' });
  if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
  return await res.json();
}

function sortNotifications(items) {
  return items.slice().sort((a, b) => {
    const wa = WEIGHTS[a.notificationType] || 0;
    const wb = WEIGHTS[b.notificationType] || 0;
    if (wa !== wb) return wb - wa; 
    const ta = new Date(a.createdAt).getTime();
    const tb = new Date(b.createdAt).getTime();
    return tb - ta; // newer first
  });
}

async function run(outFile) {
  try {
    info(`notifications from ${SOURCE_URL}`);
    const items = await fetchNotifications();
    if (!Array.isArray(items)) throw new Error('Expected array from source');
    const sorted = sortNotifications(items);
    const dest = outFile || path.join(__dirname, 'sorted_notifications.json');
    fs.writeFileSync(dest, JSON.stringify(sorted, null, 2), 'utf8');
    info(`Wrote ${sorted.length} sorted notifications to ${dest}`);
    return sorted;
  } catch (err) {
    error(`Stage run error: ${err.message}`);
    throw err;
  }
}

if (require.main === module) {
  run().catch(() => process.exit(1));
}

module.exports = { fetchNotifications, sortNotifications, run };
