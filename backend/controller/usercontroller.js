const User = require("../models/user")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body
        if(!nmae || !password || !email ||!age){
            return res.status(400).json({
                success:false,
                message:"all fields are require"
            })
        }

      const extinguser=await User.findOne({email})
        if(extinguser){
            return res.status(409).json({
                success :false,
                message:"email already exist",
                data: email
            })
        }

        const user = new User({
            name,
            email,
            password,
            age
        })

        await user.save()
        res.status(200).json({
            success: true,
            message: "data stored successfully",
            data: user
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error
        })
    }
}

   const loginUser =async(req,res)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email})
        if(!user){
            return res.status(400).json({
                success:false,
                message:"User not found"
            })
        }
        if(user.password !== password){
            return res.status(400).json({
                success:false,
                message: "Password not matched"
            })
        }
        return res.status(200).json({
            success:true,
            message:"Login Successfully",
            ldata :{
            name:user.name,
            email:user.email,
            id:user._id,
            password:user.password,
            age:user.age
            }
        })
    }
    catch(error) {
    return res.status(500).json({
        success: false,
        message: "Login failed"
    });
}
}

module.exports = {registerUser, loginUser}