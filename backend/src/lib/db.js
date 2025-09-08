import mongoose from "mongoose";
import "dotenv/config";

export const connectDB = async()=>{
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI);
        // console.log("MONGO_URI is:", process.env.MONGO_URI);
        console.log(`MONGODB Connected: ${conn.connection.host}`)
    }
    catch(err){
        console.log("Error in connecting to MongoDB ",err);
        process.exit(1); // 1-> failure
    }
}
