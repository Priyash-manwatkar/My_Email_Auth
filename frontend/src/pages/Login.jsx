import React, { useContext, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios';

const Login = () => {
  const [state, setState] = useState("signup")
  const [showPassword, setShowPassword] = useState(false)
  const { backendUrl, setIsLoggedin ,getUserData } = useContext(AppContext)
  const [userName, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const onSubmitHandeler = async (e) => {
    e.preventDefault(); // ✅ moved outside try

    try {
     axios.defaults.withCredentials = true;

      if (state === 'signup') {
        const { data } = await axios.post(
          backendUrl + '/auth/api/register',
          { email, userName, password } 
          // ✅ fixed userName
        )

        if (data.success) {
          setIsLoggedin(true);
          getUserData()
          navigate('/home')
        } else {
          toast.error(data.message) // ✅ fixed error usage
        }

      } else {
        const { data } = await axios.post(
          backendUrl + '/auth/api/login', // ✅ fixed route
          { email, password }
        )

        if (data.success) {
          setIsLoggedin(true);
            getUserData()
          navigate('/home')
        } else {
          toast.error(data.message)
        }
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message) // ✅ fixed error handling
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      
      <div className="bg-black border border-green-500 p-8 rounded-xl shadow-[0_0_20px_#00ff00] w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-green-400 text-center mb-6">
          {state === "signup" ? "Create your account" : "Login to your account"}
        </h2>

        <form className="flex flex-col gap-4" onSubmit={onSubmitHandeler}>
          
          {state === "signup" && (
            <input
              type="text"
              placeholder="Username"
              className="px-4 py-2 bg-black border border-green-400 text-white rounded-lg"
              value={userName}
              onChange={(e) => setName(e.target.value)}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="px-4 py-2 bg-black border border-green-400 text-white rounded-lg"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-2 bg-black border border-green-400 text-white rounded-lg"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2.5 text-green-400 cursor-pointer text-sm"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {state === "login" && (
            <div className="text-right">
              <a href="/resetpassword" className="text-green-400 text-sm hover:underline">
                Forgot Password?
              </a>
            </div>
          )}

          <button
            type="submit"
            className="mt-2 py-2 bg-green-400 text-black font-semibold rounded-lg"
          >
            {state === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>

        <p className="text-gray-400 text-center mt-4">
          {state === "signup" ? "Already have an account?" : "Don't have an account?"}
          <span
            onClick={() => setState(state === "signup" ? "login" : "signup")}
            className="text-green-400 cursor-pointer ml-2"
          >
            {state === "signup" ? "Login" : "Sign Up"}
          </span>
        </p>

      </div>
    </div>
  )
}

export default Login