import {neon} from "@neondatabase/serverless"

import "dotenv/config"
// its will conect database using db url
export const sql =neon(process.env.DATABASE_URL);