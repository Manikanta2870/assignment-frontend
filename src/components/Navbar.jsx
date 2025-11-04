import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const links = [
    { to: "/", label: "Home" },
    { to: "/assignments", label: "Assignments" },
    { to: "/submit", label: "Submit" },
    { to: "/dashboard", label: "Dashboard" },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 flex justify-between items-center shadow-lg">
      <div className="flex items-center gap-3">
        <div className="text-2xl">📘</div>
        <h1 className="text-2xl font-bold">AMS Portal</h1>
      </div>
      <div className="space-x-6 text-lg">
        {links.map(l => (
          <Link
            key={l.to}
            to={l.to}
            className={`hover:text-yellow-200 ${pathname === l.to ? "border-b-2 border-yellow-200 pb-1" : ""}`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
