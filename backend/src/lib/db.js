import mongoose from "mongoose"

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("MongodB Connection successfully");
    } catch (error) {
        console.error('DB connection error:', err);
        process.exit(1) // 1 means failure        
    }
} 