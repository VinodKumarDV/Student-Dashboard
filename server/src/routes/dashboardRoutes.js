import express from "express";
import Course from "../models/Course.js";
import Progress from "../models/Progress.js";
import Activity from "../models/Activity.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", authMiddleware, async (req, res) => {
  try {
    const courses = await Course.find();
    const progress = await Progress.find();
    const activities = await Activity.find({ userId: req.user.id });

    const totalTimeSpent = progress.reduce(
      (acc, item) => acc + (item.timeSpent || 0),
      0
    );

    const completedLessons = progress.reduce(
      (acc, item) => acc + (item.completedLessons || 0),
      0
    );

    res.json({
      completedLessons,
      totalTimeSpent,
      courses,
      activities,
      weeklyTrend: [
        { day: "Mon", hours: 2 },
        { day: "Tue", hours: 3 },
        { day: "Wed", hours: 1 },
        { day: "Thu", hours: 4 },
        { day: "Fri", hours: 2 },
      ],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;