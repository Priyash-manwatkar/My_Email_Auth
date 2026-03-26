import userModel from "../model/user.model.js";

export const getUserData=async(req,res)=>{
   
    let userId=req.userId;
   
    
      if(!userId)
      {
        return res.json({success:false,message:"userId not exits in cookie"})
      }

    try {
      let user=await userModel.findById(userId)
      
      if(!user)
      {
        return res.json({succcess:false,message:"user do not exits"})
      }
    
      return res.json({success:true,userData:{
        userName:user.userName,
          isAccountVerified:user.  isAccountVerified
      }})

    } catch (error) {
      return res.json({success:false,message:error.message})  
    }

}