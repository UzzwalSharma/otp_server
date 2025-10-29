import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import authRoutes from "./Routes/auth.js";
import user from "./Routes/usersave.js"
import mongoose from "mongoose";
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());


app.use("/otp", authRoutes);

const PORT = 5000;
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

connectDB();
app.use("/newuser" ,user);

app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
