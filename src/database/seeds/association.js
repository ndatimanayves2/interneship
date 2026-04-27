import Shop from '../models/shop.js';
import Product from '../models/product.js';

export const seedAssociations = async () => {
    try {
        const shop = await Shop.findOne();
        if (!shop) {
            console.log('No shop found for association seed. Skipping associations.');
            return;
        }

        const products = await Product.findAll({ where: { shopId: null } });
        if (products.length === 0) {
            console.log('No unassigned products found. Skipping association seed.');
            return;
        }

        await Promise.all(
            products.map((product) =>
                product.update({ shopId: shop.id })
            )
        );

        console.log('Association seed completed successfully.');
    } catch (error) {
        console.error('Failed to seed associations:', error);
        throw error;
    }
};
