import AssignmentCard from "../components/AssignmentCard";
import { useAssignments } from "../context/AssignmentContext";

export default function Assignments() {
  const { assignments } = useAssignments();

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Your Assignments</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assignments.map(a => <AssignmentCard key={a.id} {...a} />)}
      </div>
    </div>
  );
}
