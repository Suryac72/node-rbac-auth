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
- [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/) (Optional, for containerized setup)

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

## API Documentation

We provide a Postman collection and environment to help you test the API.

1.  **Import Collection**: Import `postman/collection.json` into Postman.
2.  **Import Environment**: Import `postman/environment.json` into Postman.
3.  **Select Environment**: Select the imported environment from the environment dropdown in Postman.
4.  **Run Requests**: You can now run the requests in the collection. Make sure the server is running.

## Docker

You can run the entire application stack (API, MongoDB, Redis) using Docker Compose. This is the easiest way to get started on a new machine.

1.  **Build and Start**:
    ```bash
    docker-compose up -d --build
    ```
    This command builds the Docker image for the API and starts all services (API, MongoDB, Redis) in the background.

2.  **View Logs**:
    ```bash
    docker-compose logs -f
    ```
    Use this to see the output from all services. Press `Ctrl+C` to exit.

3.  **Stop Services**:
    ```bash
    docker-compose down
    ```
    This stops and removes the containers.

**Note**: The Docker setup runs the application in **production mode** (using the built `dist` files).

## Troubleshooting

### Port Conflicts

If you see errors like `EADDRINUSE`, it means a port is already taken.
-   **3000**: The API server.
-   **27017**: MongoDB.
-   **6379**: Redis.

Make sure you don't have local instances of MongoDB or Redis running if you are using Docker Compose, or change the ports in `docker-compose.yml`.

### Clearing Database Data

Data is persisted in a Docker volume named `mongo-data`. To reset the database completely:

```bash
docker-compose down -v
```
