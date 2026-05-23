export default function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h3 className="text-gray-500 mb-2">
        {title}
      </h3>

      <h1 className={`text-4xl font-bold ${color}`}>
        {value}
      </h1>
    </div>
  );
}