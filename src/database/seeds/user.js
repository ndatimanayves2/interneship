import User from '../models/User.js';
import bcrypt from 'bcrypt';

export const seedusers = async () => {
    const hashpassword = await bcrypt.hash('password123', 10);
    const users = [
        {
            name: 'isimbi',
            email: 'isimbi@example.com',
            location: 'nyamirambo',
            gender: 'male',
            phoneNumber: '250788123456',
            password: hashpassword,
            age: 30,
            date_of_birth: '01-01-2000',
            type: 'customer'

        },

         {
            name: 'golden',
            email: 'golden@example.com',
            location: 'kumuhima',
            gender: 'female',
            phoneNumber: '250788123456',
            password: hashpassword,
            age: 20,
            date_of_birth: '01-01-2000',
            type: 'Seller'

        },

         {
            name: 'camilla',
            email: 'camilla@example.com',
            location: 'nyamirambo',
            gender: 'female',
            phoneNumber: '250788123456',
            password: hashpassword,
            age: 30,
            date_of_birth: '01-01-2000',
            type: 'deliver'

        },

         {
            name: 'ishimwe',
            email: 'ishimwe@example.com',
            location: 'nyamirambo',
            gender: 'male',
            phoneNumber: '250788123456',
            password: hashpassword,
            age: 30,
            date_of_birth: '01-01-2000',
            type: 'admin'

        },
    ];

    await User.bulkCreate(users, { ignoreDuplicates: true });
};