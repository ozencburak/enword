// src/data/db.ts
import * as SQLite from 'expo-sqlite';

// Singleton Pattern: We keep the database connection instance here.
let db: SQLite.SQLiteDatabase;

export const initDatabase = async () => {
  // 1. Open Database Asynchronously
  db = await SQLite.openDatabaseAsync('vocabulary.db');

  // 2. Create Table (Migration Logic)
  // WAL mode is recommended for performance in SQLite.
  await db.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS words (
      id INTEGER PRIMARY KEY NOT NULL,
      term TEXT NOT NULL,
      definition TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      step INTEGER DEFAULT 0,
      next_review_date INTEGER NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);

  console.log('Database and Table initialized successfully (Async Mode).');
};

// Accessor method to get the active DB connection
export const getDbConnection = () => {
  if (!db) {
    throw new Error("Database not initialized yet! Run initDatabase() first.");
  }
  return db;
};