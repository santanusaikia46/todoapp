import mongoose from "mongoose";

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not found in .env");
    }

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB connected");
    console.log("Host:", conn.connection.host);
    console.log("DB Name:", conn.connection.name);

  } catch (error) {
    console.error("❌ MongoDB connection failed");
    console.error(error.message);
    process.exit(1);
  }
};

export default connectDB;