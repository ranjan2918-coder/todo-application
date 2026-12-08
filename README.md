# Todo Application

A full-stack Todo web application built with Node.js, Express, MongoDB (Mongoose), and EJS templates with session-based user authentication.

## Features

- User signup, login, and logout with password hashing (`bcryptjs`) and session management (`express-session`)
- Protected `/todos` routes using session auth middleware
- Create, view, edit, toggle completion status, and delete personal todo items
- Per-user ownership checks on todo updates and deletions
- Server-rendered views with EJS and `express-ejs-layouts`

## Tech Stack

- **Backend:** Node.js, Express 5
- **Database:** MongoDB, Mongoose
- **Templating & Styling:** EJS, `express-ejs-layouts`, CSS (`public/style.css`)
- **Authentication:** `express-session`, `bcryptjs`

## Project Structure

```text
todo-application/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── todoController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── Todo.js
│   └── User.js
├── public/
│   └── style.css
├── routes/
│   ├── authRoutes.js
│   └── todoRoutes.js
├── views/
│   ├── layout.ejs
│   ├── login.ejs
│   ├── signup.ejs
│   └── todos.ejs
├── .gitignore
├── package.json
└── server.js
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB running locally or a MongoDB connection URI

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ranjan2918-coder/todo-application.git
   cd todo-application
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGO_URI=mongodb://localhost:27017/todo_app
   ```

4. Start the server:
   ```bash
   node server.js
   ```

5. Open `http://localhost:5000/login` (or `/signup`) in your browser.

## Routes

### Auth Routes (`/`)
- `GET /signup` — Render signup page
- `POST /signup` — Register a new user
- `GET /login` — Render login page
- `POST /login` — Authenticate user and start session
- `GET /logout` — Destroy session and redirect to `/login`

### Todo Routes (`/todos`)
- `GET /todos` — List todos for the logged-in user
- `POST /todos` — Create a new todo
- `POST /todos/toggle/:id` — Toggle todo completion status
- `POST /todos/edit/:id` — Update todo task text
- `POST /todos/delete/:id` — Delete a todo
