const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '..', '..', 'logs', 'app.log');

function ensureLogDir() {
  const dir = path.dirname(logFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function write(level, msg) {
  ensureLogDir();
  const timestamp = new Date().toISOString();
  const line = `${timestamp} [${level}] ${msg}\n`;
  try {
    fs.appendFileSync(logFile, line);
  } catch (e) {
    process.stderr.write(`${timestamp} [ERROR] unable to write log: ${e.message}\n`);
  }
}

function info(msg) {
  write('INFO', msg);
}

function error(msg) {
  write('ERROR', msg);
}

module.exports = { info, error };
