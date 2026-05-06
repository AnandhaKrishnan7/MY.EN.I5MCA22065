const { info, error } = require('../utils/logger');

function loggingMiddleware(req, res, next) {
	const start = Date.now();
	res.on('finish', () => {
		const duration = Date.now() - start;
		const msg = `${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`;
		info(msg);
	});
	next();
}

module.exports = loggingMiddleware;
module.exports.logger = { info, error };

