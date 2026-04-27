import Order from '../models/order.js';
import User from '../models/User.js';
import Product from '../models/product.js';

export const seedOrders = async () => {
    const user = await User.findOne();
    const product = await Product.findOne();

    if (!user || !product) {
        console.log('No user or product found for order seed. Skipping order seed.');
        return;
    }

    await Order.findOrCreate({
        where: {
            userId: user.id,
            productId: product.id,
        },
        defaults: {
            userId: user.id,
            productId: product.id,
            quantity: 1,
            totalPrice: product.price || '0.00',
            shippingAddress: '123 Hacker Hub Road, Kigali',
            status: 'pending',
            placedAt: new Date(),
        },
    });
};

export default seedOrders;
