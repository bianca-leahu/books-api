# Books API

A small REST API for managing a list of books, built with Node.js and TypeScript.
It's my practice project for learning backend fundamentals: routing, request validation and automated testing.

**Live:** https://books-api-bxrk.onrender.com/books (free tier, the first request may take ~1 min to wake up)

## Tech stack

- **Runtime:** Node.js + TypeScript
- **Framework:** [Hono](https://hono.dev)
- **Validation:** [Zod](https://zod.dev)
- **Tests:** [Vitest](https://vitest.dev)
- **Database:** PostgreSQL ([Neon](https://neon.com)) + [Drizzle ORM](https://orm.drizzle.team)

## Endpoints

| Method | Path         | What it does                                                          |
|--------|--------------|-----------------------------------------------------------------------|
| GET    | `/books`     | Returns all books                                                     |
| GET    | `/books/:id` | Returns one book by id, or `404` if it doesn't exist                  |
| POST   | `/books`     | Adds a new book. The body is validated with Zod: returns `201` with the new book, or `400` if `title` or `author` is missing. Requires a token. |
| POST   | `/register`  | Creates a user. Password is hashed with bcrypt. `201`, `400` if invalid, `409` if the email exists |
| POST   | `/login`     | Returns a JWT (valid 1 hour), or `401` if the email or password is wrong |

Protected routes need the token from `/login` in a header: `Authorization: Bearer <token>`.

Example request:

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "Dune", "author": "Frank Herbert"}'
```

> Books are stored in a PostgreSQL database, so they persist between restarts.

## Run it locally

Requires Node.js 20 or newer.

Create a `.env` file in the project root with your Postgres connection string:

DATABASE_URL=postgresql://...
JWT_SECRET=any-long-random-string

Then create the table:

npx drizzle-kit push

```bash
npm install
npm run dev
```

The API runs at http://localhost:3000

## Run the tests

```bash
npm test
```

## Project structure

- `src/app.ts`: the routes (the Hono app)
- `src/index.ts`: starts the server on port 3000
- `src/app.test.ts`: tests, which call the app directly without starting a server
