# Todo API

A RESTful Todo API built using Node.js, Express.js, MongoDB, Mongoose, JWT and bcrypt.

## Features

- User Signup
- User Login
- JWT Authentication
- Protected Routes
- Create Todo
- Get All Todos
- Get Todo by ID
- Update Todo
- Delete Todo

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- dotenv

## API Endpoints

### Authentication

POST /auth/signup

POST /auth/login

### Todos

POST /todos

GET /todos

GET /todos/:id

PUT /todos/:id

DELETE /todos/:id

## Installation

```bash
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URL=mongodb://127.0.0.1:27017/todoDB
JWT_SECRET=your_secret_key
```

Run:

```bash
node server.js
```