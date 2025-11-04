import { useAssignments } from "../context/AssignmentContext";

export default function Dashboard() {
  const { assignments } = useAssignments();
  const submitted = assignments.filter(a => a.status === "Submitted").length;
  const pending = assignments.length - submitted;

  return (
    <div className="text-center mt-10">
      <h2 className="text-3xl font-bold text-indigo-700 mb-8">Dashboard Summary 📈</h2>
      <div className="flex justify-center gap-8 flex-wrap">
        <div className="p-6 bg-green-100 rounded-2xl w-52 shadow-md">
          <h3 className="text-green-700 text-4xl font-bold">{submitted}</h3>
          <p className="text-gray-700 mt-1 font-medium">Submitted</p>
        </div>
        <div className="p-6 bg-red-100 rounded-2xl w-52 shadow-md">
          <h3 className="text-red-700 text-4xl font-bold">{pending}</h3>
          <p className="text-gray-700 mt-1 font-medium">Pending</p>
        </div>
      </div>
    </div>
  );
}
