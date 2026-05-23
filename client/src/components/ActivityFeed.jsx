export default function ActivityFeed({ activities }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-bold mb-4">Recent Activity</h2>

      <div className="space-y-3">
        {activities?.length === 0 ? (
          <p>No activity yet</p>
        ) : (
          activities.map((item, i) => (
            <div key={i} className="bg-slate-100 p-4 rounded-lg">
              {item.message}
            </div>
          ))
        )}
      </div>
    </div>
  );
}