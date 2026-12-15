import { describe, it, expect } from 'vitest';
import app from './app.js';

describe('GET /books', () => {
  it('returns the list of books', async () => {
    const res = await app.request('/books');

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(Array.isArray(data)).toBe(true);
  });
});

describe('GET /books/:id', () => {
  it('returns 404 when the book does not exist', async () => {
    const res = await app.request('/books/99');
    const data = await res.json();

    expect(res.status).toBe(404);

    expect(data.error).toBe("Ooopsie! No booksie!!");
  });
});

describe('POST /books', () => {
  it('returns 401 without a token', async () => {
    const res = await app.request('/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test', author: 'Test' }),
    });

    expect(res.status).toBe(401);
  });
});
