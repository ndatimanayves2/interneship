import User from './User.js';
import Post from './Post.js';
import Product from './product.js';
import Shop from './shop.js';
import Order from './order.js';

const applyAssociations = () => {
    try {
        User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });
        Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });

        User.hasMany(Shop, { foreignKey: 'userId', as: 'shops' });
        Shop.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

        Shop.hasMany(Product, { foreignKey: 'shopId', as: 'products' });
        Product.belongsTo(Shop, { foreignKey: 'shopId', as: 'shop' });

        User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
        Order.belongsTo(User, { foreignKey: 'userId', as: 'customer' });

        Product.hasMany(Order, { foreignKey: 'productId', as: 'orders' });
        Order.belongsTo(Product, { foreignKey: 'productId', as: 'product' });
    } catch (error) {
        console.error('Error applying model associations:', error);
    }
};

export default applyAssociations;
