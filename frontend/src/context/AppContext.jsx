import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axios from 'axios'
export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [isLoggedin, setIsLoggedin] = useState(false);
  const [userData, setUserData] = useState(null);
  axios.defaults.withCredentials=true;
  
  const userAuthenticated=async()=>{
    try {
        let {data}=await axios.get(backendUrl+'/auth/api/isauthenticated',
             { withCredentials: true }
        );
        if(data.success)
        {
            setIsLoggedin(true);
           await  getUserData()
        }
    } catch (error) {
        toast.error(error.message)
    }
  }




  const getUserData=async()=>{

    try {
        const {data}=await axios.get(backendUrl+'/user/api/get_user');
        data.success?setUserData(data.userData):toast.error(data.message);
        return data;
    } catch (error) {
        
        toast.error(error.message);
    }
  }
  useEffect(()=>{
    userAuthenticated()
  },[])



  const value = {
    backendUrl,
    isLoggedin, setIsLoggedin,
    setUserData ,getUserData,userData
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};