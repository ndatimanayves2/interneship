import Shop from '../models/shop.js';
import User from '../models/User.js';

export const seedShops = async () => {
    try {
        const user = await User.findOne();
        if (!user) {
            console.log('No user found for shop seed. Skipping shop seed.');
            return;
        }

        const shops = [
            {
                name: 'Rwanda Store',
                description: 'Local shop for electronics and services.',
                location: 'Kigali',
                phoneNumber: '250788000111',
                userId: user.id,
                status: 'active',
            },
            {
                name: 'Hacker Hub Shop',
                description: 'A shop for hackers and coders.',
                location: 'Nyamirambo',
                phoneNumber: '250788000222',
                userId: user.id,
                status: 'active',
            },
        ];

        for (const shopData of shops) {
            await Shop.findOrCreate({
                where: { name: shopData.name },
                defaults: shopData,
            });
        }

        console.log('Shop seed completed successfully.');
    } catch (error) {
        console.error('Failed to seed shops:', error);
        throw error;
    }
};
