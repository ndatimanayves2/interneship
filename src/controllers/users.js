import User from '../database/models/User.js';
import bcrypt from 'bcrypt';

//get all users of the system

export const getAllUsers = async (req, res) => {
    try {
        const allUser = await User.findAll();
        res.status(200).json(allUser);
        console.log('All users who are in the system are:', allUser);
    } catch (error) {
       res.status(500).json({ error: error.message });
    }
};

//get single user
export const singleUser=async(req,res)=>{
    try{
        const user=await User.findByPk(req.params.id);
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json(user);
    } catch(error){
        res.status(500).json({error:error.message});
    }
}

//create user
export const createUser=async(req,res)=>{
    try{
        const {name,email,password,location}=req.body;
        
        // Validate required fields
        const missingFields = [];
        if (!name) missingFields.push('name');
        if (!email) missingFields.push('email');
        if (!password) missingFields.push('password');
        if (!location) missingFields.push('location');
        
        if (missingFields.length > 0) {
            return res.status(400).json({ 
                error: `Missing required fields: ${missingFields.join(', ')}`,
                requiredFields: ['name', 'email', 'password', 'location']
            });
        }
        
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({
            name,
            email,
            password:hashedPassword,
            location
        });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}


//update user
export const updateUser=async(req,res)=>{
    try{
        const user=await User.findByPk(req.params.id);
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        await user.update(req.body);
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}
//delete user
export const deleteUser=async(req,res)=>{
    try{
        const findUser=await User.findByPk(req.params.id);
        if(!findUser){
            return res.status(404).json({message:"User not found"})
        }
        await findUser.destroy();
        res.status(200).json({message:"User deleted successfully"});
    } catch (error) {
        res.status(500).json({error:error.message});
    }
}