import fs from 'fs';
import { Client } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const sqlFile = './sql_scripts/creation.sql';

(async () => {
  const conn = process.env.POSTGRES_URL || 'postgres://localhost:5432/roommeet';
  const client = new Client({ connectionString: conn });
  try {
    await client.connect();
    console.log('Connected to database, running creation script');
    const sql = fs.readFileSync(sqlFile, 'utf-8');
    await client.query(sql);
    console.log('Database initialized.');
  } catch (err) {
    console.error('Error initializing database:', err);
  } finally {
    await client.end();
  }
})();
