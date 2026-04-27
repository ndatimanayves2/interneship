import { Sequelize } from "sequelize";
import dotenv from "dotenv";
import path from "path";


dotenv.config();

const dialect = process.env.DB_DIALECT || "mysql";
const storagePath = process.env.DB_STORAGE
    ? path.resolve(process.cwd(), process.env.DB_STORAGE)
    : path.resolve(process.cwd(), "src/database/database.sqlite");

let sequelize;

if (dialect === "sqlite") {
    sequelize = new Sequelize({
        dialect: "sqlite",
        storage: storagePath,
        logging: false,
    });
} else {
    if (!process.env.DB_NAME || !process.env.DB_USER || !process.env.DB_HOST) {
        throw new Error("Database environment variables are missing. Check your .env file.");
    }

    sequelize = new Sequelize(
        process.env.DB_NAME,
        process.env.DB_USER,
        process.env.DB_PASSWORD,
        {
            host: process.env.DB_HOST,
            port: Number(process.env.DB_PORT) || 3306,
            dialect,
            logging: false,
        }
    );
}

export default sequelize;
