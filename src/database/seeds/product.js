import Product from '../models/product.js';

export const seedProducts = async () => {
    const products = [
        {
            id: '01',
            productName: 'Sample A',
            size: 'Large',
            price: '10.99',
            type: 'Food',
            description: 'Sample product A',
            image: 'https://example.com/image-a.png',
            status: 1,
        },
        {
            id: '02',
            productName: 'Sample B',
            size: 'Medium',
            price: '12.99',
            type: 'Food',
            description: 'Sample product B',
            image: 'https://example.com/image-b.png',
            status: 1,
        },
        {
            id: '03',
            productName: 'Sample C',
            size: 'Small',
            price: '8.50',
            type: 'Food',
            description: 'Sample product C',
            image: 'https://example.com/image-c.png',
            status: 1,
        },
    ];

    await Product.bulkCreate(products, { ignoreDuplicates: true });
};