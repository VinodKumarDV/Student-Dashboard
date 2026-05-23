export default function MentorTable({
  students,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-bold mb-4">
        Top Students
      </h2>

      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3">
              Student
            </th>

            <th className="text-left p-3">
              Score
            </th>
          </tr>
        </thead>

        <tbody>
          {students?.map((student, index) => (
            <tr
              key={index}
              className="border-b"
            >
              <td className="p-3">
                {student.name}
              </td>

              <td className="p-3">
                {student.score}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}