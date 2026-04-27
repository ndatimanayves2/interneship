import sequelize from "../../config/db.js";
import Shop from "../models/shop.js";

export const createShopsTable = async () => {
    try {
        await sequelize.authenticate();

        await sequelize.query("DROP TABLE IF EXISTS shops_backup;");

        await sequelize.query("PRAGMA foreign_keys = OFF;");
        await Shop.sync({ alter: true, logging: false });
        await sequelize.query("PRAGMA foreign_keys = ON;");

        console.log("Shops table created successfully.");
    } catch (error) {
        console.error("Failed to create shops table", error);
        throw error;
    }
};