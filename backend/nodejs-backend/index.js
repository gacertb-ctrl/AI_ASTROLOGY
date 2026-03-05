'use strict';

require('dotenv').config();

const app = require('./src/app');
const { connectDB } = require('./src/config/database');
const { connectRedis } = require('./src/config/redis');
const config = require('./src/config');

// Start HTTP server immediately
const server = app.listen(config.PORT, '0.0.0.0', () => {
    console.log(`\n🚀 AI Astrology Backend (Node.js MVC) started`);
    console.log(`   URL  : http://0.0.0.0:${config.PORT}`);
    console.log(`   Env  : ${config.NODE_ENV}`);
    console.log(`   APIs : /api/auth | /api/panchangam | /api/horoscope | /api/compatibility`);
    console.log(`          /api/predictions | /api/ai | /api/booking | /api/payment\n`);
});

// Connect to DB and Redis in background — non-fatal
connectDB().catch(err => console.warn('[DB] MongoDB unavailable (non-fatal):', err.message));
connectRedis().catch(err => console.warn('[Redis] Redis unavailable (non-fatal):', err.message));

// Graceful shutdown
function shutdown(signal) {
    console.log(`\n[Shutdown] ${signal} received...`);
    server.close(() => process.exit(0));
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
