import express from 'express';
import dotenv from 'dotenv';

import createConnection from './config/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import autRoute from './route/auth.route.js';
import userRoute from './route/user.route.js';
dotenv.config();
let app=express();
let port =process.env.PORT || 8000;
const allowedOrigins=['http://localhost:5173']
app.use(cors({origin:allowedOrigins,credentials:true}))
app.use(express.json());
app.use(cookieParser());

app.use('/auth/api/',autRoute)
app.use('/user/api/',userRoute)

console.log(process.env.MONGO_URL)
createConnection();
app.listen(port,()=>{
    console.log(` server is listening on port ${port}`)
})