import mongoose from "mongoose";

const activitySchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  message: String,
  type: {
    type: String,
    enum: ["lesson", "login", "course"],
    default: "lesson",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Activity", activitySchema);