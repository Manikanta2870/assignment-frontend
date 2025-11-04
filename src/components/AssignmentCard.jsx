export default function AssignmentCard({ id, title, status, deadline }) {
  return (
    <div className="p-5 bg-white shadow-xl rounded-2xl transform hover:-translate-y-2 hover:shadow-2xl transition-all border border-gray-100">
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className={`font-medium text-sm ${status === "Submitted" ? "text-green-600" : "text-red-500"}`}>
        {status}
      </p>
      <p className="text-gray-500 text-sm mt-1">Deadline: <span className="font-medium text-gray-700">{deadline}</span></p>
    </div>
  );
}
