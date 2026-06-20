module.exports = {
  databaseUrl: process.env.DATABASE_URL,

  dir: "src/migrations",

  direction: "up",

  migrationsTable: "pgmigrations",
};
