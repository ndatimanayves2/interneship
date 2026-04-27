const authorize=(...roles)=>(req,res,next)=>{
    if(!req.user){
        return res.status(401).json({message:"Access denied: No user authenticated"});
    }
    next();
}
export default authorize;