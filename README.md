# Puul Test API

A robust NestJS-based REST API for managing tasks and users, featuring authentication, analytics, and a PostgreSQL database.

## 🚀 Features

- **Authentication**: Secure JWT-based authentication.
- **User Management**: Create and retrieve users with filtering capabilities.
- **Task Management**: Full CRUD operations for tasks with assignment and filtering.
- **Analytics**: Dashboard statistics for system overview.
- **Database**: PostgreSQL integration using TypeORM.
- **Dockerized**: Easy setup with Docker Compose.

## 🛠️ Prerequisites

- [Docker](https://www.docker.com/) and [Docker Compose](https://docs.docker.com/compose/) installed on your machine.

## 🐳 Getting Started with Docker

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd puul_test
    ```

2.  **Start the application:**
    Run the following command to build and start the containers (database and API):
    ```bash
    docker-compose up --build
    ```

3.  **Access the API:**
    The API will be available at `http://localhost:3000`.

## 📡 API Endpoints

### Authentication
-   `POST /auth/login`: Authenticate a user and receive a JWT token.

### Users (Protected)
*Requires `Authorization: Bearer <token>` header*
-   `POST /users`: Create a new user.
-   `GET /users`: Retrieve a list of users. Supports filtering via query parameters (e.g., `?email=...`).

### Tasks (Protected)
*Requires `Authorization: Bearer <token>` header*
-   `POST /tasks`: Create a new task.
-   `GET /tasks`: Retrieve a list of tasks. Supports filtering (e.g., `?assigned_user_id=...`, `?status=...`).
-   `PATCH /tasks/:id`: Update an existing task.
-   `DELETE /tasks/:id`: Delete a task.

### Analytics (Protected)
*Requires `Authorization: Bearer <token>` header*
-   `GET /analytics`: Retrieve system statistics and analytics data.

### Testing
-   `yarn run test:e2e`: Run end-to-end tests.
