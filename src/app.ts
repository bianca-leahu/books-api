import { Hono } from 'hono';
import { z } from 'zod';

const app = new Hono()

app.get('/', (c) => {
  // Send back a plain-text response. Status 200 (= OK) by default.
  return c.text('Hello Bya!')
})

type Book = {
  id: number;
  title: string;
  author: string;
};

const newBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
});

const books: Book[] = [
  {id: 1, title: "Yolo1", author: "Me"},
  {id: 2, title: "Yolo2", author: "Me"},
  {id: 3, title: "Yolo3", author: "Me"}
];

app.get('/books', (c) => {
  return c.json(books);
});

app.get('/books/:id', (c) => {
  const id = Number(c.req.param("id"));

  const book = books.find(item => item.id === id);

  if (!book) {
    return c.json({ error: "Ooopsie! No booksie!!" }, 404);
  }

  return c.json(book);
});

app.post('/books', async (c) => {
  const body = await c.req.json();

  const result = newBookSchema.safeParse(body);

    console.log('sss', result);

  if (!result.success) {
    return c.json({ error: "Invalid book", details: result.error.issues }, 400);
  }

  const newBook: Book = {
    id: books.length + 1,
    title: result.data.title,
    author: result.data.author
  };

  books.push(newBook);

  return c.json(newBook, 201);
});

// Export the app so other files can use it:
//   - index.ts imports it to run the real server
//   - later, our tests will import it to test routes WITHOUT starting a server
// Same idea as `export default` on a React component.
export default app
