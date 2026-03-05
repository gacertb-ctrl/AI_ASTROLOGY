'use strict';

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const config = require('./config');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const rateLimiter = require('./middleware/rateLimiter');
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./swagger');

const app = express();

// ── Core middleware ───────────────────────────────────────────────────────────
app.use(cors({ origin: config.CORS_ORIGINS, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
if (config.NODE_ENV !== 'test') app.use(morgan('dev'));
app.use(rateLimiter.general);

// ── Health / Root ─────────────────────────────────────────────────────────────
app.get('/api/v1/health', (req, res) =>
    res.json({ status: 'healthy', service: 'ai-astrology-backend', version: '2.0.0', runtime: 'nodejs', env: config.NODE_ENV })
);

app.get('/api/v1/', (req, res) =>
    res.json({
        service: 'AI Astrology - Node.js MVC Backend',
        version: '2.0.0',
        docs: '/api/v1',
        endpoints: ['/api/v1/auth', '/api/v1/panchangam', '/api/v1/horoscope', '/api/v1/compatibility', '/api/v1/predictions', '/api/v1/ai', '/api/v1/booking', '/api/v1/payment'],
    })
);

// ── API routes ────────────────────────────────────────────────────────────────
app.use('/api/v1', routes);

// ── Swagger Documentation ─────────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs, { explorer: true }));

// ── 404 ───────────────────────────────────────────────────────────────────────
app.use((req, res) => res.status(404).json({ success: false, error: `Route not found: ${req.method} ${req.path}` }));

// ── Error handler ─────────────────────────────────────────────────────────────
app.use(errorHandler);

module.exports = app;
