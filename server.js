const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

require("dotenv").config();

const express = require("express");
const helmet = require("helmet");

const authenticate = require("./middleware/auth");
const errorHandler = require("./middleware/errorHandler");

const apiRoutes = require("./routes/api");
const debugRoutes = require("./routes/debug");

const app = express();

// Parse JSON requests
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Apply security headers
app.use(helmet());

// Home route
app.get("/", (req, res) => {
    res.send("Task 19 - Production Route Locking");
});

// Protected API routes
app.use("/api", authenticate, apiRoutes);

// Enable debug routes only in development
if (process.env.NODE_ENV !== "production") {
    app.use("/debug", debugRoutes);
}

// Test error route
app.get("/error", (req, res, next) => {
    next(new Error("Sample error for testing"));
});

// Error handler (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;