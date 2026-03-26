import express from 'express';
import { userAuth } from '../middleware/auth.middleware.js';
import { getUserData } from '../controller/getuser.controller.js';

const userRoute=express.Router();

userRoute.get('/get_user',userAuth,getUserData)

export default userRoute; 