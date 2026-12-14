import { Hono } from 'hono';
import { z } from 'zod';
import { eq } from 'drizzle-orm';
import { db } from './db/index.js';
import { booksTable } from './db/schema.js';

const app = new Hono()

app.get('/', (c) => {
  // Send back a plain-text response. Status 200 (= OK) by default.
  return c.text('Hello Bya!')
})

const newBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
});

app.get('/books', async (c) => {
  const books = await db.select().from(booksTable);

  return c.json(books);
});

app.get('/books/:id', async (c) => {
  const id = Number(c.req.param("id"));

  const [book] = await db.select().from(booksTable).where(eq(booksTable.id, id));

  if (!book) {
    return c.json({ error: "Ooopsie! No booksie!!" }, 404);
  }

  return c.json(book);
});

app.post('/books', async (c) => {
  const body = await c.req.json();

  const result = newBookSchema.safeParse(body);

  if (!result.success) {
    return c.json({ error: "Invalid book", details: result.error.issues }, 400);
  }

  const [newBook] = await db.insert(booksTable).values(result.data).returning();

  return c.json(newBook, 201);
});

export default app
