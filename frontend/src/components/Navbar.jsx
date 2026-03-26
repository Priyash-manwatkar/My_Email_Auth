// import React, { useContext, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { AppContext } from "../context/AppContext";
// import { toast } from "react-toastify";
// import axios from "axios";

// const Navbar = () => {
//   const navigate = useNavigate();
//   const { userData, backendUrl, setUserData, setIsLoggedin } =
//     useContext(AppContext);

//   const [showMenu, setShowMenu] = useState(false);

//   const logOut = async () => {
//     try {
//       axios.defaults.withCredentials = true;
//       const { data } = await axios.post(
//         backendUrl + "/auth/api/logout",
//         {},
//         { withCredentials: true }
//       );

//       if (data.success) {
//         setIsLoggedin(false);
//         setUserData(null);
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   const sendOtpVerification = async () => {
//     try {
//       axios.defaults.withCredentials = true;
//       const { data } = await axios.post(
//         backendUrl + "/auth/api/send_otp_verify"
//       );

//       if (data.success) {
//         toast.success("OTP sent to your email");
//         navigate("/verifyemail");
//       }
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <nav className="bg-black border-b border-green-500 sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

//         {/* Brand */}
//         <div
//           onClick={() => navigate("/")}
//           className="flex items-center gap-3 cursor-pointer"
//         >
//           <div className="w-10 h-10 rounded-md overflow-hidden border border-green-400">
//             <img
//               src="https://i.ibb.co/Y0tJF7k/green-logo.jpg"
//               alt="logo"
//               className="w-full h-full object-cover"
//             />
//           </div>
//           <h1 className="text-green-400 text-xl font-semibold tracking-wide">
//             MyApp
//           </h1>
//         </div>

//         {/* Right Side */}
//         {userData ? (
//           <div className="relative">
//             {/* Avatar */}
//             <div
//               onClick={() => setShowMenu(!showMenu)}
//               className="
//                 w-10 h-10 rounded-full 
//                 bg-green-500 text-black font-semibold 
//                 flex items-center justify-center cursor-pointer
//                 hover:bg-green-400 transition
//               "
//             >
//               {userData.userName[0].toUpperCase()}
//             </div>

//             {/* Dropdown */}
//             {showMenu && (
//               <div
//                 className="
//                 absolute right-0 mt-3 w-44
//                 bg-black text-green-300
//                 border border-green-500/40
//                 rounded-lg shadow-lg
//                 animate-fadeIn
//               "
//               >
//                 <ul className="text-sm py-1">

//                   {!userData.isAccountVerified && (
//                     <li
//                       onClick={sendOtpVerification}
//                       className="
//                         px-4 py-3 cursor-pointer
//                         hover:bg-green-500 hover:text-black
//                         transition
//                       "
//                     >
//                       Verify Email
//                     </li>
//                   )}

//                   <li
//                     onClick={logOut}
//                     className="
//                       px-4 py-3 cursor-pointer
//                       hover:bg-red-500 hover:text-black
//                       transition
//                     "
//                   >
//                     Logout
//                   </li>

//                 </ul>
//               </div>
//             )}
//           </div>
//         ) : (
//           <button
//             onClick={() => navigate("/")}
//             className="
//               px-6 py-2 rounded-lg 
//               border border-green-400 
//               text-green-400 
//               hover:bg-green-400 hover:text-black
//               transition
//             "
//           >
//             Login
//           </button>
//         )}
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
import React, { useContext, useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, backendUrl, setUserData, setIsLoggedin } =
    useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);

  const menuRef = useRef(null); // 🔥 Dropdown reference
  const avatarRef = useRef(null); // 🔥 Avatar reference

  // CLOSE DROPDOWN ON OUTSIDE CLICK
  useEffect(() => {
    function handleClickOutside(e) {
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        !avatarRef.current.contains(e.target)
      ) {
        setShowMenu(false);
      }
    }

    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  const logOut = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        backendUrl + "/auth/api/logout",
        {},
        { withCredentials: true }
      );

      if (data.success) {
        setIsLoggedin(false);
        setUserData(null);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const sendOtpVerification = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(
        backendUrl + "/auth/api/send_otp_verify"
      );

      if (data.success) {
        toast.success("OTP sent to your email");
        navigate("/verifyemail");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <nav className="bg-black border-b border-green-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-md overflow-hidden border border-green-400">
            <img
              src="https://i.ibb.co/Y0tJF7k/green-logo.jpg"
              alt="logo"
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-green-400 text-xl font-semibold tracking-wide">
            MyApp
          </h1>
        </div>

        {/* Right */}
        {userData ? (
          <div className="relative">
            {/* Avatar */}
            <div
              ref={avatarRef}
              onClick={() => setShowMenu(!showMenu)}
              className="
                w-10 h-10 rounded-full 
                bg-green-500 text-black font-semibold 
                flex items-center justify-center cursor-pointer
                hover:bg-green-400 transition
              "
            >
              {userData.userName[0].toUpperCase()}
            </div>

            {/* Dropdown */}
            {showMenu && (
              <div
                ref={menuRef}
                className="
                  absolute right-0 mt-3 w-44
                  bg-black text-green-300
                  border border-green-500/40
                  rounded-lg shadow-lg
                  animate-fadeIn
                "
              >
                <ul className="text-sm py-1">

                  {!userData.isAccountVerified && (
                    <li
                      onClick={sendOtpVerification}
                      className="
                        px-4 py-3 cursor-pointer
                        hover:bg-green-500 hover:text-black
                        transition
                      "
                    >
                      Verify Email
                    </li>
                  )}

                  <li
                    onClick={logOut}
                    className="
                      px-4 py-3 cursor-pointer
                      hover:bg-red-500 hover:text-black
                      transition
                    "
                  >
                    Logout
                  </li>

                </ul>
              </div>
            )}
          </div>
        ) : (
          <button
            onClick={() => navigate("/")}
            className="
              px-6 py-2 rounded-lg 
              border border-green-400 
              text-green-400 
              hover:bg-green-400 hover:text-black
              transition
            "
          >
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;