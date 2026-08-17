# Todo API

A REST API for managing a todo list, built with Node.js, Express, and PostgreSQL.

## About

This project is a small backend built to practice REST API design, PostgreSQL integration, and input validation with Zod. It exposes standard CRUD endpoints for managing tasks, with parameterized SQL queries, proper HTTP status codes, and centralized validation schemas.

## Features

- Full CRUD on tasks (Create, Read, Update, Delete)
- PostgreSQL persistence via connection pooling (`pg`)
- Input validation with [Zod](https://zod.dev/)
- Parameterized SQL queries (protection against SQL injection)
- Environment-based configuration (`.env`, never committed)
- Proper HTTP status codes (200, 201, 204, 400, 404, 500)

## Tech stack

- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL
- **Validation**: Zod
- **Dev tooling**: nodemon

## Requirements

- Node.js (LTS recommended)
- PostgreSQL (local install or Docker)

## Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file at the root of the project:
   ```
   DB_USER=todo_user
   DB_PASSWORD=your_password
   DB_NAME=todo_db
   DB_HOST=localhost
   DB_PORT=5432
   PORT=3000
   ```

3. Create the database and table (via `psql`):
   ```sql
   CREATE USER todo_user WITH PASSWORD 'your_password';
   CREATE DATABASE todo_db OWNER todo_user;

   \c todo_db

   CREATE TABLE todos (
       id SERIAL PRIMARY KEY,
       title VARCHAR(255) NOT NULL,
       is_done BOOLEAN NOT NULL DEFAULT false,
       created_at TIMESTAMP NOT NULL DEFAULT NOW()
   );

   GRANT ALL PRIVILEGES ON TABLE todos TO todo_user;
   GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO todo_user;
   ```

4. Start the server in development mode:
   ```bash
   npm run dev
   ```

The API is now available at `http://localhost:3000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | List all tasks |
| GET | `/todos/:id` | Get a single task |
| POST | `/todos` | Create a new task |
| PUT | `/todos/:id` | Update a task (partial updates supported) |
| DELETE | `/todos/:id` | Delete a task |

### Example requests

**Create a task**
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn PostgreSQL"}'
```

**Update a task (partial)**
```bash
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"is_done":true}'
```

**Delete a task**
```bash
curl -X DELETE http://localhost:3000/todos/1
```

## Project structure

```
todo-api/
├── src/
│   ├── server.js
│   ├── db.js
│   ├── routes/
│   │   └── todos.js
│   └── validation/
│       └── todoSchema.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## What I learned

- Designing a REST API with clear resource-based routes and correct HTTP semantics
- Managing a PostgreSQL connection pool from Node.js
- Writing parameterized SQL queries to prevent SQL injection
- Centralizing input validation with Zod instead of manual checks
- Handling partial updates safely with `COALESCE` in SQL
- Managing secrets and configuration through environment variables

## Next steps

- Authentication (JWT) and protected routes
- Automated tests
- Deployment

## Author

- [Nathan Jeanbourquin](https://github.com/Nathan3942)

## License

Personal training project. Educational use.
