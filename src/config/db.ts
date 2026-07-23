import mongoose from "mongoose";

export async function connectDB(): Promise<void> {
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URI as string);
    console.log(`Database connected Successfully to;${connection.connection.host} `);
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}