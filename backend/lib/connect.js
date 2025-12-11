import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export const connectDB= async()=>{
        try{
                const  pass= process.env.pass;
                const MONGODB_URL=`mongodb+srv://arorasagar540:${pass}@cluster0.wiunv5n.mongodb.net/chatx?retryWrites=true&w=majority&appName=Cluster0`

 await mongoose.connect(MONGODB_URL);
 console.log("mongodb connected");
        }catch(err){
       console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
        }    
}