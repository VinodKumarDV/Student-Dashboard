import express from "express";
import { Parser } from "json2csv";

import Course from "../models/Course.js";
import Progress from "../models/Progress.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/csv", authMiddleware, async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized user" });
    }

    const role = req.user.role || "student";

    const courses = await Course.find();
    const progress = await Progress.find();

    const data = courses.map((course) => {
      const related = progress.find(
        (p) => p.course === course.name
      );

      return {
        role,
        course: course.name,
        completion: course.completed || 0,
        completedLessons: related?.completedLessons || 0,
        timeSpent: related?.timeSpent || 0,
      };
    });

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment(
      role === "mentor"
        ? "mentor-report.csv"
        : "student-report.csv"
    );

    return res.send(csv);
  } catch (err) {
    console.log("EXPORT ERROR:", err);
    return res.status(500).json({ message: err.message });
  }
});

export default router;