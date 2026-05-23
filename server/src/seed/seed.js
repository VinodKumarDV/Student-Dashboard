import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "../models/Course.js";

dotenv.config();

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ MongoDB Connected");

    await Course.deleteMany();

    await Course.insertMany([
      {
        name: "React",
        completed: 90,
      },
      {
        name: "Node.js",
        completed: 70,
      },
      {
        name: "MongoDB",
        completed: 80,
      },
    ]);

    console.log("🌱 Seed Data Added Successfully");

    await mongoose.connection.close();
    console.log("🔌 DB Disconnected");

    process.exit(0);
  } catch (error) {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  }
};

seedDB();