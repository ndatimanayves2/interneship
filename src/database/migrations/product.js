import sequelize from "../../config/db.js";
import Product from "../models/product.js";

export const createProductsTable = async () => {
    try {
        await sequelize.authenticate();

        await sequelize.query("DROP TABLE IF EXISTS products_backup;");

        await sequelize.query("PRAGMA foreign_keys = OFF;");
        await Product.sync({ alter: true, logging: false });
        await sequelize.query("PRAGMA foreign_keys = ON;");

        console.log("Products table created successfully.");
    } catch (error) {
        console.log("Failed to create products table", error);
        throw error;
    }
};

export default createProductsTable;