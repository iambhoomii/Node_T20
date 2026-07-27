const swaggerJsDoc = require("swagger-jsdoc");

const options = {
definition: {
    openapi: "3.0.0",

    components: {
        securitySchemes: {
            ApiKeyAuth: {
                type: "apiKey",
                in: "header",
                name: "x-api-key",
                description: "Enter your API key"
            }
        }
    },

    security: [
        {
            ApiKeyAuth: []
        }
    ],
    info: {
      title: "Task20 Secure API",
      version: "1.0.0",
      description: "Secure API documentation for Task20 backend"
    },
    servers: [
      {
        url: "http://localhost:3000"
      }
    ]
  },
  apis: [
    "./routes/*.js"
  ]
};

const swaggerSpec = swaggerJsDoc(options);

module.exports = swaggerSpec;