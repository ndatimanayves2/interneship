import sequelize from "../../config/db.js";
import Post from "../models/Post.js";

export const createPostsTable = async () => {
    await sequelize.authenticate();
    await Post.sync({ alter: true, logging: false });
    console.log("Posts table created successfully.");
};
