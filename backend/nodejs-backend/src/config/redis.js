'use strict';

const { createClient } = require('redis');
const config = require('./index');

let client = null;

let hasLoggedError = false;

async function connectRedis() {
    client = createClient({
        url: config.REDIS_URL,
        socket: { reconnectStrategy: 5000 } // Try every 5 seconds instead of spinning
    });
    client.on('error', (err) => {
        if (!hasLoggedError) {
            console.warn('[Redis] Error (non-fatal):', err.message);
            hasLoggedError = true;
        }
    });
    client.on('connect', () => {
        console.log('[Redis] Connected');
        hasLoggedError = false;
    });
    await client.connect();
    return client;
}

function getRedis() {
    return client;
}

async function cacheGet(key) {
    if (!client) return null;
    try { return await client.get(key); } catch { return null; }
}

async function cacheSet(key, value, ttlSeconds = 3600) {
    if (!client) return;
    try { await client.setEx(key, ttlSeconds, typeof value === 'string' ? value : JSON.stringify(value)); } catch { }
}

module.exports = { connectRedis, getRedis, cacheGet, cacheSet };
