import Post from '../models/Post.js';
import User from '../models/User.js';

export const seedPosts = async () => {
    const user = await User.findOne();
    if (!user) {
        console.log('No user found for post seed. Skipping post seed.');
        return;
    }

    await Post.findOrCreate({
        where: { title: 'Welcome to Hacker Hub' },
        defaults: {
            content: 'This is the first post in the Hacker Hub project.',
            published: true,
            userId: user.id,
        },
    });
};
