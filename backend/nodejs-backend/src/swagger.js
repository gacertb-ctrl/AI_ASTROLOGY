'use strict';

const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./config');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'AI Astrology Platform - Unified Node.js API',
            version: '2.0.0',
            description: 'API documentation for the unified Node.js MVC Backend (replacing legacy Python microservices).',
            contact: {
                name: 'AI Astrology Support',
                email: 'support@ai-astrology.com'
            }
        },
        servers: [
            {
                url: `http://localhost:${config.PORT}/api/v1`,
                description: 'Development Server'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ],
    },
    // Automatically pull definitions from comments in route files
    apis: ['./src/routes/*.js', './src/models/*.js'],
};

const specs = swaggerJsdoc(options);
module.exports = specs;
