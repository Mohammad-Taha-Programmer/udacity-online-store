import dotenv from 'dotenv';
import {Pool} from 'pg';

dotenv.config();

const {POSTGRES_HOST, POSTGRES_DATABASE, POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_PORT} = process.env;

const databaseConnectionClient: Pool = new Pool({
    host: POSTGRES_HOST,
    database: POSTGRES_DATABASE,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    port: POSTGRES_PORT ? parseInt(POSTGRES_PORT) : 5432,
});

export default databaseConnectionClient;