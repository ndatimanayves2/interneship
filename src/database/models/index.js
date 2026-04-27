import sequelize from "../../config/db.js";
import User from "./User.js";
import Post from "./Post.js";
import Product from "./product.js";
import Shop from "./shop.js";
import Order from "./order.js";
import applyAssociations from "./association.js";

applyAssociations();

const db = {
    sequelize,
    User,
    Post,
    Product,
    Shop,
    Order,
};

export default db;