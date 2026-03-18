import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Fix __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env
dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

// Export config
export const PORT= process.env.PORT
export const SALT_ROUNDS= process.env.SALT_ROUNDS
export const JWT_SECRET= process.env.JWT_SECRET
export const JWT_EXPIRY= process.env.JWT_EXPIRY
export const FLIGHT_SERVICE= process.env.FLIGHT_SERVICE
export const BOOKING_SERVICE= process.env.BOOKING_SERVICE
export const DB_NAME= process.env.DB_NAME
export const DB_USERNAME= process.env.DB_USERNAME
export const DB_PASSWORD= process.env.DB_PASSWORD
export const DB_HOST= process.env.DB_HOST
export const DB_DIALECT= process.env.DB_DIALECT || "mysql"