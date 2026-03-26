import React, {useEffect, useContext } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
const VerifyEmail = () => {

  axios.defaults.withCredentials=true
  const {  backendUrl,
    isLoggedin
     ,getUserData,userData}=useContext(AppContext)
  const inputRef = React.useRef([])

  const navigate=useNavigate();

  const handelInput=(e,index)=>{
    if(e.target.value.length >0 && index<inputRef.current.length-1)
{
  inputRef.current[index+1].focus();
}
  }
  const handelKeyDown=(e,index)=>{
    if(e.key==='Backspace' && e.target.value==='' && index>0)
    {
      inputRef.current[index-1].focus();
    }
  }

  const handelPaste=(e)=>{
    const paste=e.clipboardData.getData('text').trim();
    const pasteArray=paste.split('');
    pasteArray.forEach((char,index)=>{
     if(inputRef.current[index])
      inputRef.current[index].value=char
    })

  }

const onSubmithandeler=async(e)=>{
  try {
    e.preventDefault();
    const otpArray=inputRef.current.map(e=>e.value);
    const otp=otpArray.join('')
    const {data}=await axios.post(backendUrl+'/auth/api/verify-email',{otp})
    if(data.success)
    {
      toast.success(data.message)
      getUserData()
      navigate('/home')
    }

  } catch (error) {
     toast.error(error.message) 
  }
}


useEffect(()=>{
isLoggedin && userData && userData. isAccountVerified && navigate('/home')
},[isLoggedin,userData])


  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      
      <form className="bg-black border border-green-500 p-8 rounded-xl shadow-[0_0_20px_#00ff00] w-full max-w-md text-center" onSubmit={onSubmithandeler}>
        
        <h1 className="text-2xl font-bold text-green-400 mb-6">
          Verify Email
        </h1>

        <div className="flex justify-center gap-3 mb-6" onPaste={handelPaste}>
          {
            Array(6).fill(0).map((_, index) => (
              <input
                key={index}
                maxLength="1"
                required
                ref={e => inputRef. current[index] = e}
               onInput={(e)=>handelInput(e,index)}
               onKeyDown={(e)=>handelKeyDown(e,index)}


                className="w-12 h-12 text-center text-xl bg-black border border-green-400 text-white rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-green-400 shadow-[0_0_10px_#00ff00]"
              />
            ))
          }
        </div>

        <button
          className="w-full py-2 bg-green-400 text-black font-semibold rounded-lg 
          hover:bg-green-300 transition duration-300 shadow-[0_0_10px_#00ff00]"
        >
          Verify Email
        </button>

      </form>
    </div>
  )
}

export default VerifyEmail