import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import User from "../database/models/User.js"

export const Register = async (req, res) => {
    try {
        const { name, fullName, email, password, location, ...otherData } = req.body;
        const userName = name || fullName;

        const missingFields = [];
        if (!userName) missingFields.push('name');
        if (!email) missingFields.push('email');
        if (!password) missingFields.push('password');
        if (!location) missingFields.push('location');

        if (missingFields.length > 0) {
            return res.status(400).json({ 
                error: `Missing required fields: ${missingFields.join(', ')}`,
                requiredFields: ['name', 'email', 'password', 'location']
            });
        }

        const findUser = await User.findOne({ where: { email: email } });
        if (findUser) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashpassword = await bcrypt.hash(password, 10);
        const userAccount = await User.create({
            name: userName,
            email,
            password: hashpassword,
            location,
            ...otherData
        });

        res.status(201).json({ message: "User registered successfully", user: userAccount });

    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ where: { email } });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
        res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};
