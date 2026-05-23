import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
  course: String,
  completedLessons: Number,
  totalLessons: Number,
  timeSpent: Number,
});

export default mongoose.model("Progress", progressSchema);