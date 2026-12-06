import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { neon } from '@neondatabase/serverless';

if (!process.env.DATABASE_URL) {
  console.error('DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}

const sql = neon(process.env.DATABASE_URL);
const root = path.resolve(import.meta.dirname, '..');

const file = path.join(
  root,
  'db',
  'migrations',
  '002_weekly_meal_plan.sql'
);

const contents = await readFile(file, 'utf8');

const statements = contents
  .split('\n')
  .filter((line) => !line.trim().startsWith('--'))
  .join('\n')
  .split(';')
  .map((statement) => statement.trim())
  .filter(Boolean);

for (const statement of statements) {
  await sql.query(statement);
}

console.log('Weekly meal plan migration completed.');
