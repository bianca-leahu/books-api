// =============================================================
// index.ts — STARTS the server
// Takes the rules from app.ts and makes them listen on a port.
// This is the file `npm run dev` runs (see "dev" in package.json).
// =============================================================

// `serve` comes from Hono's Node adapter: it starts a real HTTP server in Node.
import { serve } from '@hono/node-server'

// Import our app (the rules) from app.ts.
// Yes, it says ".js" even though the file is ".ts". That's a quirk of
// TypeScript + Node ES modules: you write the name the file will have
// AFTER it's compiled to JavaScript. Just accept it and move on :)
import app from './app.js'

serve(
  {
    // "For every incoming request, ask app.fetch what to answer."
    // app.fetch is literally a function: (Request) => Response
    fetch: app.fetch,
    // The "door number" on your computer the server listens on.
    // That's why the URL is http://localhost:3000
    port: 3000,
  },
  // Runs ONCE, when the server is ready. Prints the message in your Terminal.
  (info) => {
    console.log('info', info)
  }
)
