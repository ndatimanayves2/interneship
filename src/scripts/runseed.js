import { createUsersTable } from '../database/migrations/users.js';
import { createProductsTable } from '../database/migrations/product.js';
import { createPostsTable } from '../database/migrations/posts.js';
import { createShopsTable } from '../database/migrations/shop.js';
import { seedusers } from '../database/seeds/user.js';
import { seedPosts } from '../database/seeds/posts.js';
import { seedProducts } from '../database/seeds/product.js';
import { seedShops } from '../database/seeds/shop.js';
import { seedAssociations } from '../database/seeds/association.js';
import { seedOrders } from '../database/seeds/order.js';

const runSeeds = async () => {
    try {
        // STEP 1: create tables
        await createUsersTable();
        await createShopsTable();
        await createProductsTable();
        await createPostsTable();

        // STEP 2: base data
        await seedusers();
        await seedShops();

        // STEP 3: dependent data
        await seedProducts();

        // STEP 4: relationships
        await seedAssociations();
        await seedOrders();
        await seedPosts();

        console.log('Seeds data inserted successfully');
        process.exit(0);

    } catch (error) {
        console.error('failed to seed project data:', error);
        process.exit(1);
    }
};

runSeeds();