import db from './index';

export const initDB = () => {

      console.log('🔧 Initializing database...')


    db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            open_id_hash TEXT UNIQUE NOT NULL,
            username TEXT NOT NULL,
            quota INTEGER NOT NULL DEFAULT 0,
            refresh_token TEXT NOT NULL,
            refresh_token_expire_at INTEGER NOT NULL,
            create_time INTEGER NOT NULL
        )
    `);

      console.log('✅ Database ready')

}