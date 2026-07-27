# Task 19 – Production Route Locking

## Overview

This project demonstrates how to secure an Express.js application for a production environment by implementing authentication, environment-based route protection, secure error handling, and HTTP security headers.

## Objective

* Protect production API routes using API key authentication.
* Disable debug endpoints in production.
* Store sensitive configuration in environment variables.
* Prevent internal error details from being exposed.
* Apply security headers using Helmet.
* Verify production-ready application behavior.

## Technologies Used

* Node.js
* Express.js
* Helmet
* Dotenv

## Project Structure

```text
Task19/
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── routes/
│   ├── api.js
│   └── debug.js
├── .env
├── .env.production
├── server.js
├── package.json
└── README.md
```

## Installation

1. Clone the repository.

```bash
git clone <repository-url>
```

2. Navigate to the project directory.

```bash
cd Task19
```

3. Install dependencies.

```bash
npm install
```

## Running the Application

### Development Mode

Configure `.env`:

```env
NODE_ENV=development
```

Start the server:

```bash
node server.js
```

### Production Mode

Configure `.env`:

```env
NODE_ENV=production
```

Restart the server:

```bash
node server.js
```

## API Endpoints

### Home

```
GET /
```

Returns the application status.

### Protected API

```
GET /api/data
```

Required Header:

```
x-api-key: <API_KEY>
```

### Debug Route

```
GET /debug
```

* Available only in development mode.
* Disabled in production.

### Error Route

```
GET /error
```

Used to verify production-safe error handling.

## Security Features

* API key authentication
* Environment-based route gating
* Production-safe error responses
* Helmet security headers
* Environment variable configuration
* Debug routes disabled in production

## Verification

* Authentication verified.
* Debug endpoint inaccessible in production.
* Stack traces hidden from clients.
* Helmet security headers applied successfully.
* Environment-based configuration working as expected.

## Outcome

Successfully implemented production route locking by securing API endpoints, disabling development routes in production, protecting sensitive configuration, preventing information leakage, and applying industry-standard security headers.
