import { Hono } from "hono";
import { z } from "zod";
import { eq } from "drizzle-orm";
import { db } from "./db/index.js";
import { booksTable, usersTable } from "./db/schema.js";
import bcrypt from "bcryptjs";
import { jwt, sign } from "hono/jwt";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Bya!");
});

const newBookSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
});

const authSchema = z.object({
  email: z.email(),
  password: z.string().min(8),
});

app.post("/register", async (c) => {
  const body = await c.req.json();
  const result = authSchema.safeParse(body);

  if (!result.success) {
    return c.json({ error: "Invalid data", details: result.error.issues }, 400);
  }

  const { email, password } = result.data;

  const [existingUser] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (existingUser) {
    return c.json({ error: "Email already registered" }, 409);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const [user] = await db
    .insert(usersTable)
    .values({ email, passwordHash })
    .returning({ id: usersTable.id, email: usersTable.email });

  return c.json(user, 201);
});

app.post("/login", async (c) => {
  const body = await c.req.json();
  const result = authSchema.safeParse(body);

  if (!result.success) {
    return c.json({ error: "Invalid data", details: result.error.issues }, 400);
  }

  const { email, password } = result.data;

  const [user] = await db
    .select()
    .from(usersTable)
    .where(eq(usersTable.email, email));

  if (!user) {
    return c.json({ error: "Invalid email or password" }, 401);
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);

  if (!isValid) {
    return c.json({ error: "Invalid email or password" }, 401);
  }

  const token = await sign(
    { sub: user.id, exp: Math.floor(Date.now() / 1000) + 60 * 60 },
    process.env.JWT_SECRET!,
    "HS256",
  );

  return c.json({ token });
});

app.get("/books", async (c) => {
  const books = await db.select().from(booksTable);

  return c.json(books);
});

app.get("/books/:id", async (c) => {
  const id = Number(c.req.param("id"));

  const [book] = await db
    .select()
    .from(booksTable)
    .where(eq(booksTable.id, id));

  if (!book) {
    return c.json({ error: "Ooopsie! No booksie!!" }, 404);
  }

  return c.json(book);
});

app.post(
  "/books",
  jwt({ secret: process.env.JWT_SECRET!, alg: "HS256" }),
  async (c) => {
    const body = await c.req.json();

    const result = newBookSchema.safeParse(body);

    if (!result.success) {
      return c.json(
        { error: "Invalid book", details: result.error.issues },
        400,
      );
    }

    const [newBook] = await db
      .insert(booksTable)
      .values(result.data)
      .returning();

    return c.json(newBook, 201);
  },
);

export default app;
