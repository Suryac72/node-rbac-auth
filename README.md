# RBAC Auth Service

A Role-Based Access Control (RBAC) authentication service built with Node.js, Express, TypeScript, MongoDB, and Redis.

## Features

- **Authentication**: JWT-based authentication with Redis session management.
- **Authorization**: Role-based access control (Admin, User, etc.).
- **Security**: Helmet, CORS, and bcryptjs for security.
- **Validation**: Zod for request validation.
- **Logging**: Winston and Morgan for logging.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: MongoDB (Mongoose)
- **Caching**: Redis
- **Validation**: Zod

## Prerequisites

- [Node.js](https://nodejs.org/) (v14+)
- [MongoDB](https://www.mongodb.com/)
- [Redis](https://redis.io/)

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=3000

# Database Configuration
MONGO_URI=mongodb://localhost:27017/rbac-auth

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=1h
```

## Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd node-rbac-auth
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

## Running the Application

### Development Mode

Run the application in development mode with hot-reloading:

```bash
npm run dev
```

### Production Mode

Build and start the application:

```bash
npm run build
npm start
```

## Docker

You can also run the application using Docker Compose:

```bash
docker-compose up -d
```
