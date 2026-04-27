import User from '../models/User.js';
import sequelize from '../../../config/db.js';

// Example seed data (adjust as needed)
const seedUsers = async () => {
  await sequelize.sync({ force: false });
  await User.bulkCreate([
    {
      email: 'test@example.com',
      password: 'hashedpassword',
      phoneNumber: '1234567890',
      location: 'Test Location',
    },
  ]);
};

export default seedUsers;
