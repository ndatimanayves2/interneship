import { DataTypes, Model } from 'sequelize';
import sequelize from '../../config/db.js';

class User extends Model {}

User.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true,
        autoIncrement:true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true,
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    phoneNumber: {
        type: DataTypes.STRING,
        allowNull: true,
    },
    location: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    gender: {
        type: DataTypes.ENUM("male", "female", "other"),
        allowNull: true,
    },
    age:{
        type: DataTypes.INTEGER,
        allowNull:true
    },
    date_of_birth:{
        type: DataTypes.STRING,
        allowNull: true,
    },
    type:{
        type:DataTypes.ENUM("admin","customer","Seller","deliver"),
        allowNull:false,
        defaultValue:"customer"
    },
}, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    timestamps: true,
});

export default User;
