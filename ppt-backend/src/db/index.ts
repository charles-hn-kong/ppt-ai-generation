import Database from 'better-sqlite3'
import path from 'path';

const databasePath = path.join(process.cwd(), 'data.db');

const db = new Database(databasePath);

db.pragma('journal_mode = WAL')

export default db;