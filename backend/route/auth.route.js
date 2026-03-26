import express, { Router } from 'express';
import { isAuthenticated, loginUser, logOut, registerUser, resetPassword, resetPasswordOtp, sendOtpVerify, verifyEmail } from '../controller/user.controller.js';
import { userAuth } from '../middleware/auth.middleware.js';

const autRoute=express.Router();

autRoute.post('/register',registerUser);
autRoute.post('/login',loginUser);
autRoute.post('/logout',logOut);
autRoute.post('/send_otp_verify',userAuth,sendOtpVerify);
autRoute.post('/verify-email',userAuth,verifyEmail)
autRoute.get('/isauthenticated',userAuth,isAuthenticated)
autRoute.post('/send_restotp',resetPasswordOtp);
autRoute.post('/reset_password',resetPassword)
export default autRoute;
