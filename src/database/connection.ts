import 'dotenv/config';
import { Pool } from 'pg';

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
    throw new Error('Environment variable DATABASE_URL is required but was not provided');
}

// Use the single DATABASE_URL provided by Supabase (pooler on port 6543)
export const pool = new Pool({
    connectionString: databaseUrl,
    // Supabase requires SSL/TLS; disable certificate verification only when necessary
    ssl: { rejectUnauthorized: false }
});

export default pool;