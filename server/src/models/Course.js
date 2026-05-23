import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  name: String,
  completed: Number,
});

export default mongoose.model("Course", courseSchema);