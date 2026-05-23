import { LayoutDashboard, Users, BookOpen } from "lucide-react";

export default function Sidebar() {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-10">
        EduTrack
      </h1>

      <nav className="space-y-4">
        <div className="flex items-center gap-3 hover:bg-slate-800 p-3 rounded-lg cursor-pointer">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </div>

        <div className="flex items-center gap-3 hover:bg-slate-800 p-3 rounded-lg cursor-pointer">
          <BookOpen size={20} />
          <span>Courses</span>
        </div>

        <div className="flex items-center gap-3 hover:bg-slate-800 p-3 rounded-lg cursor-pointer">
          <Users size={20} />
          <span>Mentors</span>
        </div>
      </nav>
    </div>
  );
}