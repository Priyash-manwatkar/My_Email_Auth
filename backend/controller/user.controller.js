import userModel from "../model/user.model.js";
import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken"
import transport from "../config/nodemailer.js";
import { WELCOME_EMAIL_TEMPLATE, RESET_PASSWORD,VERIFY_ACCOUNT } from "../config/emailtemplate.js";


export const registerUser=async(req,res)=>{

    let {userName,email,password}=req.body;

    if(!userName || !email || !password)
    {
        return res.json({message:"details are missing"})
    }
    try {
    let hashedPassowrd=await bcrypt.hash(password,10);

    let isUserExit=await userModel.findOne({email});
    if(isUserExit)
    {
        return res.json({message:"User Already Exits"})
    }

    let user=await userModel.create({userName,email,password:hashedPassowrd})
   

    let token= jwt.sign({id:user._id },process.env.JWT_SECRET,{expiresIn:'7d'})

    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:process.env.NODE_ENV=="production"?"none":"strict",
        maxAge:7*24*60*60*1000
    });

 const mailOptions = {
    from: process.env.SENDER_EMAIL,
    to: email,
    subject: "Welcome",
    // text: `Welcome to my website, your email is ${email}`
    html:WELCOME_EMAIL_TEMPLATE.replace("{{name}}", email)
};

await transport.sendMail(mailOptions);

    return res.json({success:true})
        
    } catch (error) {
         return res.json(error.message)
    }
}
export const loginUser=async(req,res)=>{
    try {
        let {email,password}=req.body;

        if(!email || !password)
        {
            return res.json({success:false,message:"Incomplete details"});
        }

        let user=await userModel.findOne({email});

        if(!user)
        {
            return res.json({success:false,message:"user not exits"})
        }

        let isMatch=await bcrypt.compare(password,user.password);

        if(!isMatch)
        {
            return res.json({success:false,message:"password inccorect"});
        }

        let token= jwt.sign({id:user._id },process.env.JWT_SECRET,{expiresIn:'7d'})

    res.cookie("token",token,{
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:process.env.NODE_ENV=="production"?"none":"strict",
        maxAge:7*24*60*60*1000
    });
  return res.json({success:true})



    } catch (error) {
         return res.json({message:"error occured",error})
    }
}
export const logOut=async(req,res)=>{
    try {

        res.clearCookie("token",
            {
        httpOnly:true,
        secure:process.env.NODE_ENV=="production",
        sameSite:process.env.NODE_ENV=="production"?"none":"strict",
       
        })
        res.json({success:true,message:"logged out "})
        
    } catch (error) {
        return res.json({success:false,message:"error occured",error})
    }
}
//sending otp for verification

export const sendOtpVerify = async (req, res) => {
    try {
        const userId = req.userId; 

        if (!userId) return res.status(400).json({ success: false, message: "User ID not found in token" });

        const user = await userModel.findById(userId);
        console.log(user)
        if (!user) return res.status(404).json({ success: false, message: "User not found" });
        if (user.isAccountVerified) return res.json({ success: true, message: "Account already verified" });

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.verifyOtp = otp;
        user.otpExpired = Date.now() + 24 * 60 * 60 * 1000;

        await user.save();

        const mailOption = {
            from: process.env.SENDER_EMAIL,
            to: user.email,
            subject: "OTP to verify your account",
             html:VERIFY_ACCOUNT.replace("{{otp}}", otp)
        };

        await transport.sendMail(mailOption);

        return res.json({ success: true, message: "OTP sent on your email" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ success: false, message: "Server error", error: error.message });
    }
};
export const verifyEmail=async(req,res)=>{
    let {otp}=req.body;
    const userId = req.userId; 

    if(!userId || !otp)
    {
        return res.json("message: invalid details to verify your email")
    }
    try {
        
        let user=await userModel.findById(userId);

        if(user.verifyOtp='' || user.verifyOtp!=otp)
        {
            return res.json({message:"invalid otp"})
        }

        if(user.otpExpired<Date.now())
        {
            return res.json({message:"otp for verification is expired "})
        }
        user.isAccountVerified=true;
        user.verifyOtp='';
        user.otpExpired=0
        await user.save();
        return res.json({success:true,message:"email verified"})
    } 
    catch (error) {
          return res.json({success:false,message:"error occured",error})
    }
}

// check Authenticated

export const isAuthenticated=async(req,res)=>{
    try {
        return res.status(200).json({success:true})
    } catch (error) {
       return res.json({success:false,error})   
    }
}
// reset password otp
export const resetPasswordOtp=async(req,res)=>{
   let {email}=req.body;

   if(!email)
   {
    return res.json({success:false,message:"invalid email to reset passowrd"})
   }

    try {
let user = await userModel.findOne({ email });


   
        if(!user)
        {
            return res.json({success:false,message:"user do not exits to so cannot resent password"})
        }

        let otp=String(Math.floor(100000+Math.random()*900000));
        user.resetOtp=otp
        user.resetOtpatExpiredAt=Date.now()+15*60*1000;
        await user.save();

        let mailOption={
            from:process.env.SENDER_EMAIL,
            to:user.email,
            subject:"OTP to reset your password",
            text:`verify your otp ${otp}`,
             html:RESET_PASSWORD.replace("{{otp}}", otp)
        }

        await transport.sendMail(mailOption);

        return res.json({sucess:true,message:"otp to reset password sent successfully"})

    } catch (error) {
         return res.json({success:false,error: error.message})
    }
}
//reset password

export const resetPassword=async(req,res)=>{
    let {otp,email,newPassword}=req.body;

    if(!otp || !email || !newPassword)
    {
        return res.json({success:false,message:"details not there"})
    }

     try {
        let user=await userModel.findOne({email});
        if(!user)
        {
            return res.json({success:false,message:"no user present"})
        }

        if(user.resetOtp =='' || user.resetOtp!=otp)
        {
            return res.json({success:false,message:"invalid otp"})
        }
        if(user.resetOtpatExpiredAt< Date.now())
        {
            return res.json({success:false,message:"Otp expired"})
        }

      let hashedPassword=await bcrypt.hash(newPassword,10);

      user.password=hashedPassword;
      user.resetOtp='';
      user.resetOtpatExpiredAt=0;

      await user.save();

      return res.json({success:true,message:"password has been rest"})


     } catch (error) {
        return res.json({success:false,error:error.message})
     }
}