import { useState } from 'react'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Login from './pages/Login'
import VerifyEmail from './pages/VerifyEmail'
import Resetpassword from './pages/Resetpassword'
import Home from './pages/Home'
import Navbar from './components/Navbar'
  import { ToastContainer, toast } from 'react-toastify';

  import 'react-toastify/dist/ReactToastify.css';
function App() {


  return (
    <>
    
     <div>
    <ToastContainer/>
      <Routes>
       <Route path='/' element={<Login/>} />
<Route path='/home' element={<Home/>} />
        <Route path='/verifyemail' element={<VerifyEmail/>}/>
        <Route path='/resetpassword' element={<Resetpassword/>}/>
      </Routes>
     </div>
    </>
  )
}

export default App
