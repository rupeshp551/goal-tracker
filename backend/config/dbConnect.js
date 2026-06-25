import mongoose from "mongoose";

const dbConnect = async (req, res) => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Could not connect to MongoDB");
    }
};

export default dbConnect;