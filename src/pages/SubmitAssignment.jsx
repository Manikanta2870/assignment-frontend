import { useState } from "react";
import { useAssignments } from "../context/AssignmentContext";

export default function SubmitAssignment() {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const { addAssignment } = useAssignments();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !deadline) return alert("Please provide title and deadline.");
    addAssignment({ title, deadline, status: "Submitted" });
    setTitle(""); setDeadline("");
    alert("Assignment Submitted ✅");
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg border border-gray-100 mt-10">
      <h2 className="text-2xl font-semibold text-center text-indigo-700 mb-6">Submit Your Assignment</h2>
      <input type="text" placeholder="Assignment Title" value={title} onChange={(e)=>setTitle(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none" />
      <input type="date" value={deadline} onChange={(e)=>setDeadline(e.target.value)} className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500 outline-none" />
      <button type="submit" className="bg-indigo-600 text-white w-full py-3 rounded-lg hover:bg-indigo-700 transition">Submit Assignment</button>
    </form>
  );
}
