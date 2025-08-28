import { Pool } from "pg";
import dotenv from "dotenv";
import { config } from "../../environnement/config";

dotenv.config();

const dbConfig = config.db;

const pool = new Pool(dbConfig);

 pool 
   .connect()
    .then(() => console.log("Connected to the database successfully"))
    .catch((err) => console.error("Database connection error:", err));

export default pool;