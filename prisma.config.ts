import { defineConfig } from "@prisma/client";

export default defineConfig({
  db: {
    adapter: "sqlite",
    url: process.env.DATABASE_URL, // points to your SQLite file
  },
});
