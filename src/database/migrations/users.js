import sequelize from "../../config/db.js";
import User from "../models/User.js";

export const createUsersTable = async () => {
    await sequelize.authenticate();

    const tables = await sequelize.getQueryInterface().showAllTables();

    if (tables.includes("users")) {
        console.log("Users table already exists.");

        await sequelize.query(`
            DELETE FROM users
            WHERE id NOT IN (
                SELECT MIN(id) FROM users GROUP BY email
            );
        `);

        await sequelize.query("DROP TABLE IF EXISTS users_backup;");
    }

    await sequelize.query("PRAGMA foreign_keys = OFF;");
    await User.sync({ alter: true, logging: false });
    await sequelize.query("PRAGMA foreign_keys = ON;");

    console.log("Users table created successfully.");
};