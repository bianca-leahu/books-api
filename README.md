# Books API

A small REST API for managing a list of books, built with Node.js and TypeScript.
It's my practice project for learning backend fundamentals: routing, request validation and automated testing.

## Tech stack

- **Runtime:** Node.js + TypeScript
- **Framework:** [Hono](https://hono.dev)
- **Validation:** [Zod](https://zod.dev)
- **Tests:** [Vitest](https://vitest.dev)

## Endpoints

| Method | Path         | What it does                                                          |
|--------|--------------|-----------------------------------------------------------------------|
| GET    | `/books`     | Returns all books                                                     |
| GET    | `/books/:id` | Returns one book by id, or `404` if it doesn't exist                  |
| POST   | `/books`     | Adds a new book. The body is validated with Zod: returns `201` with the new book, or `400` if `title` or `author` is missing |

Example request:

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "Dune", "author": "Frank Herbert"}'
```

> Books are stored in memory for now, so they reset when the server restarts. A real database is the next step.

## Run it locally

Requires Node.js 20 or newer.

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
