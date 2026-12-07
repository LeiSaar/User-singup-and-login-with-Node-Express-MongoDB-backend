
# User Authentication & Product Management API

A RESTful backend application built with **Node.js, Express.js, TypeScript, and MongoDB**. This project provides API functionality for user registration, login, authentication, and product management.

The application follows a modular backend architecture, separating application logic and API responsibilities to improve maintainability, scalability, and future development.

## Features

### Authentication & User Management
- User registration (Sign Up).
- User login (Sign In).
- User authentication and access control.
- Secure handling of user credentials.
- User-related API operations.

### Product Management
- Create new products.
- Retrieve product information.
- Update existing products.
- Delete products.
- Manage product data through RESTful API endpoints.

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend web framework |
| TypeScript | Static typing and maintainable code |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| REST API | Communication between clients and the backend |

## Project Architecture

The project follows a modular backend structure to separate different application responsibilities.

The main components include:

- **Routes:** Define API endpoints and handle incoming HTTP requests.
- **Controllers:** Handle application logic and process client requests.
- **Models:** Define database schemas and manage MongoDB data.
- **Middleware:** Handle request processing and authentication-related operations.
- **Configuration:** Manage application settings and database connections.

## Getting Started

Follow the instructions below to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [MongoDB](https://www.mongodb.com/) (local installation or MongoDB Atlas)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/LeiSaar/User-singup-and-login-with-Node-Express-MongoDB-backend.git
```

### 2. Navigate to the Project Directory

```bash
cd User-singup-and-login-with-Node-Express-MongoDB-backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the example values with your actual configuration. The variable names should match those used in your application.

**Important:** Never commit your `.env` file or expose sensitive credentials in a public repository.

### 5. Start the Application

Run the development or production command defined in your `package.json`.

For example:

```bash
npm run dev
```

The API should now be available at:

```text
http://localhost:5000
```

The port depends on your environment configuration.

## API Documentation

The backend exposes RESTful API endpoints for authentication and product management.

### Authentication Endpoints

| HTTP Method | Functionality |
|---|---|
| POST | User registration |
| POST | User login |

### Product Management Endpoints

| HTTP Method | Functionality |
|---|---|
| POST | Create a product |
| GET | Retrieve products |
| GET | Retrieve a product by ID |
| PUT/PATCH | Update a product |
| DELETE | Delete a product |

*Note: The exact endpoint paths and HTTP methods should be checked against the implemented routes.*

## Development Objectives

This project demonstrates practical backend development concepts, including:

- Building RESTful APIs with Express.js.
- Developing backend applications using TypeScript.
- Integrating MongoDB into a Node.js application.
- Implementing user registration and authentication.
- Designing modular and maintainable backend architecture.
- Performing CRUD operations for product management.
- Handling HTTP requests and responses.

## Future Improvements

Potential extensions to the project include:

- Role-based access control (RBAC).
- Advanced input validation and error handling.
- Product search, filtering, and pagination.
- Automated unit and integration testing.
- API documentation using Swagger.
- Docker-based development and deployment.

## Author

**Lei Huang**

GitHub: [LeiSaar](https://github.com/LeiSaar)

---

*This project was developed to practice and demonstrate backend development skills using Node.js, Express.js, TypeScript, and MongoDB.*
