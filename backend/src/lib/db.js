import mongoose from "mongoose";
import "dotenv/config";

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MONGODB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error("Error in connecting to MongoDB", err);
        throw err;
    }
};
