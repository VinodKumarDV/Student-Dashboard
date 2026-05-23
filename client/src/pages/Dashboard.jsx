import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

import TrendChart from "../components/charts/TrendChart";
import CourseChart from "../components/charts/CourseChart";
import ActivityFeed from "../components/ActivityFeed";
import MentorTable from "../components/MentorTable";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.clear();
          window.location.href = "/login";
        }
      }
    };

    fetchData();
  }, []);

  const handleExport = async () => {
  console.log("Exporting started...");
  const token = localStorage.getItem("token");

  const res = await axios.get(
    "http://localhost:5000/api/export/csv",
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      responseType: "blob",
    }
  );

  console.log("Exporting completed, preparing download...", res.data);

  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement("a");

  link.href = url;
  link.setAttribute("download", "report.csv");

  document.body.appendChild(link);
  link.click();
};

  if (!data) return <div className="p-10">Loading...</div>;

  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Navbar onExport={handleExport}/>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          <StatCard title="Completed Lessons" value={data.completedLessons} color="text-indigo-600" />
          <StatCard title="Time Spent" value={`${data.totalTimeSpent} hrs`} color="text-green-600" />
          <StatCard title="Courses" value={data.courses?.length || 0} color="text-pink-600" />
          <StatCard title="Recommendations" value={data.recommendations?.length || 0} color="text-orange-600" />
        </div>

        {/* RECOMMENDATIONS */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mt-8">
          <h2 className="text-2xl font-bold mb-4">Recommendations</h2>

          <ul className="space-y-3">
            {data.recommendations?.map((item, i) => (
              <li key={i} className="bg-slate-100 p-4 rounded-lg">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <TrendChart data={data.weeklyTrend || []} />
          <CourseChart data={data.courses || []} />
        </div>

        {/* REAL ACTIVITY FEED */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <ActivityFeed activities={data.activities || []} />

          <MentorTable students={data.topStudents || []} />
        </div>
      </div>
    </div>
  );
}