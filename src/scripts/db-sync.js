import sequelize from "../config/db.js";  
import "../database/models/index.js"; // Ensure models are loaded
import { createUsersTable } from "../database/migrations/users.js";
import { createPostsTable } from "../database/migrations/posts.js";
import { createShopsTable } from "../database/migrations/shop.js";
import { createProductsTable } from "../database/migrations/product.js";
import { createOrdersTable } from "../database/migrations/order.js";

const syncDatabase = async () => {
    try {
        console.log("database starting to sync...");
        await sequelize.authenticate();
        console.log("Database connection established successfully.");
        
        await createUsersTable(); // Ensure the users table is created first
        await createPostsTable(); // Create posts table with relationship
        await createShopsTable(); // Create shops table before products
        await createProductsTable(); // Create products table
        await createOrdersTable(); // Create orders table after products and users
        console.log("Database synchronized successfully.");
        process.exit(0); // Exit after successful sync
    } catch (error) {
        console.log("failed to sync database", error);
        process.exit(1); // Exit with error code
    }
};

syncDatabase();
