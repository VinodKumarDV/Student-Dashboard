export default function Navbar({ onExport }) {
    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <div className="bg-white shadow-sm p-5 rounded-xl flex justify-between items-center">
            <div>
                <h2 className="text-2xl font-bold">
                    {user?.role === "mentor"
                        ? "Mentor Dashboard"
                        : "Student Dashboard"}
                </h2>

                <h2 className="text-2xl font-bold">
                    Welcome back, {user?.name} 👋
                </h2>

                <p className="text-gray-500">
                    {user?.role === "mentor"
                        ? "Let’s guide your students to success today."
                        : "Let’s continue building your skills today."}
                </p>
            </div>

            <div className="flex items-center gap-4">
                <div className="bg-indigo-600 text-white px-4 py-2 rounded-lg capitalize">
                    {user?.role}
                </div>

                <button
                    onClick={onExport }
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                    Export CSV
                </button>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}