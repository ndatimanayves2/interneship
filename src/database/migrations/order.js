import sequelize from "../../config/db.js";
import Order from "../models/order.js";

const disableForeignKeys = async () => {
    const dialect = sequelize.getDialect();
    if (dialect === "sqlite") {
        await sequelize.query("PRAGMA foreign_keys = OFF;");
    } else if (dialect === "mysql") {
        await sequelize.query("SET FOREIGN_KEY_CHECKS = 0;");
    }
};

const enableForeignKeys = async () => {
    const dialect = sequelize.getDialect();
    if (dialect === "sqlite") {
        await sequelize.query("PRAGMA foreign_keys = ON;");
    } else if (dialect === "mysql") {
        await sequelize.query("SET FOREIGN_KEY_CHECKS = 1;");
    }
};

export const createOrdersTable = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.query("DROP TABLE IF EXISTS orders_backup;");
        await disableForeignKeys();
        try {
            await Order.sync({ alter: true, logging: false });
        } finally {
            await enableForeignKeys();
        }
        console.log("Orders table created successfully.");
    } catch (error) {
        console.error("Failed to create orders table", error);
        throw error;
    }
};

export default createOrdersTable;
