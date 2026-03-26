import React, { useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Resetpassword = () => {
  const navigate = useNavigate("");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [otp,setOtp]=useState('')
  const [isEmailsent, setIsEmailsent] = useState(false);
  const [isOtpsubmitted, setIsOtpSubbmitted] = useState(false);
   let {backendUrl}=useContext(AppContext);

  axios.defaults.withCredentials=true;
  let inputRef = useRef([]);

  const handelInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRef.current.length - 1) {
      inputRef.current[index + 1].focus();
    }
  };

  const handelKeyDown = (e, index) => {
    if (e.key === "Backspace" && e.target.value === "" && index > 0) {
      inputRef.current[index - 1].focus();
    }
  };

  const handelPaste = (e) => {
    const paste = e.clipboardData.getData("text");
    const pasteArray = paste.split("");

    pasteArray.forEach((char, index) => {
      if (inputRef.current[index]) inputRef.current[index].value = char;
    });
  };


  const submitEmail=async(e)=>{

  
    try {
        e.preventDefault();
       
      let {data}=await axios.post(backendUrl+'/auth/api/send_restotp',{email});
     console.log(data)
    data.success?toast.success(data.message):toast.success(data.message)&& setIsEmailsent(true);
    data.success && setIsEmailsent(true)
      
    } catch (error) {
      toast.error(data.message);
    }
  }


  const submitOtp=async(e)=>{
    e.preventDefault();
    let otpArray=inputRef.current.map(e=>e.value);
    setIsOtpSubbmitted(true);
    setOtp(otpArray.join('')) 
  }
  const submitNewPassword=async(e)=>{
   e.preventDefault();
   try {
    let {data}=await axios.post(backendUrl+'/auth/api/reset_password',{otp,email,newPassword});
    console.log(data)
    data.success?toast.success(data.message):toast.error(data.message)
    data.success && navigate('/')
   } catch (error) {
    toast.error(error.message)
   }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        
        {!isEmailsent && (
          <form className="bg-black border border-green-500 p-8 rounded-xl shadow-[0_0_20px_#00ff00] text-center space-y-4"
          onSubmit={submitEmail}
          >
            <h2 className="text-2xl text-green-400 font-bold">Reset Password</h2>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 bg-black border border-green-400 text-white rounded-lg 
              focus:ring-2 focus:ring-green-400 outline-none shadow-[0_0_10px_#00ff00]"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              className="w-full py-2 bg-green-400 text-black font-semibold rounded-lg 
              hover:bg-green-300 transition duration-300 shadow-[0_0_10px_#00ff00]"
            >
              Send OTP
            </button>
          </form>
        )}

      
        {!isOtpsubmitted && isEmailsent && 
          <form className="bg-black border border-green-500 p-8 mt-6 rounded-xl shadow-[0_0_20px_#00ff00] text-center" onSubmit={submitOtp}>
            <h1 className="text-2xl font-bold text-green-400 mb-6">
              Verify Email
            </h1>

            <div
              className="flex justify-center gap-3 mb-6"
              onPaste={handelPaste}
            >
              {Array(6)
                .fill(0)
                .map((_, index) => (
                  <input
                    key={index}
                    maxLength="1"
                    required
                    ref={(e) => (inputRef.current[index] = e)}
                    onInput={(e) => handelInput(e, index)}
                    onKeyDown={(e) => handelKeyDown(e, index)}
                    className="w-12 h-12 text-center text-xl bg-black border border-green-400 text-white rounded-lg 
                      focus:outline-none focus:ring-2 focus:ring-green-400 shadow-[0_0_10px_#00ff00]"
                  />
                ))}
            </div>

            <button
              className="w-full py-2 bg-green-400 text-black font-semibold rounded-lg 
              hover:bg-green-300 transition duration-300 shadow-[0_0_10px_#00ff00]"
            >
              Verify OTP
            </button>
          </form>
        }

        
        {isOtpsubmitted && isEmailsent && (
          <form className="bg-black border border-green-500 p-8 mt-6 rounded-xl shadow-[0_0_20px_#00ff00] text-center space-y-4" onSubmit={submitNewPassword}>
            <h2 className="text-2xl text-green-400 font-bold">
              Enter New Password
            </h2>

            <input
              type="password"
              placeholder="New password"
              className="w-full px-4 py-2 bg-black border border-green-400 text-white rounded-lg 
              focus:ring-2 focus:ring-green-400 outline-none shadow-[0_0_10px_#00ff00]"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />

            <button
              className="w-full py-2 bg-green-400 text-black font-semibold rounded-lg 
              hover:bg-green-300 transition duration-300 shadow-[0_0_10px_#00ff00]"
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Resetpassword;