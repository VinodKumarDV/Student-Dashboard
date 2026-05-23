import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function MentorDashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <div className="flex-1 p-8">
        <Navbar />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">
              Total Students
            </h3>

            <h1 className="text-4xl font-bold text-indigo-600">
              120
            </h1>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">
              Active Courses
            </h3>

            <h1 className="text-4xl font-bold text-green-600">
              8
            </h1>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <h3 className="text-gray-500">
              Avg Performance
            </h3>

            <h1 className="text-4xl font-bold text-pink-600">
              89%
            </h1>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm mt-8">
          <h2 className="text-2xl font-bold mb-4">
            Mentor Insights
          </h2>

          <ul className="space-y-4">
            <li className="bg-slate-100 p-4 rounded-lg">
              React course engagement increased by 12%
            </li>

            <li className="bg-slate-100 p-4 rounded-lg">
              15 students need help in Node.js
            </li>

            <li className="bg-slate-100 p-4 rounded-lg">
              MongoDB completion rate improved
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}