import mongoose from 'mongoose';
const createConnection=async()=>{
    try {
        mongoose.connection.on("connected",()=>{
            console.log("database is Connected");
        })
        await mongoose.connect(process.env.MONGO_URL);
    } catch (error) {
        console.log("database is not connected",error.message)
    }
}
export default createConnection;