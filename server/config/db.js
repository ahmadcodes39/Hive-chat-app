import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
export const connectDB = async () => {
  try {
    const connectToDb = await mongoose.connect(process.env.MONGO_URI);
    if (connectToDb) {
      console.log("connect to db successfully");
    } else {
      console.log("Fail to connect to db");
    }
  } catch (error) {
    console.log(error);
  }
};
