'use strict';

const mongoose = require('mongoose');
const config = require('./index');

async function connectDB() {
    mongoose.connection.on('connected', () => console.log('[DB] MongoDB connected'));
    mongoose.connection.on('error', (err) => console.error('[DB] MongoDB error:', err));
    mongoose.connection.on('disconnected', () => console.warn('[DB] MongoDB disconnected'));

    await mongoose.connect(config.MONGODB_URL, {
        serverSelectionTimeoutMS: 5000,
    });
}

async function disconnectDB() {
    await mongoose.disconnect();
    console.log('[DB] MongoDB disconnected gracefully');
}

module.exports = { connectDB, disconnectDB };
