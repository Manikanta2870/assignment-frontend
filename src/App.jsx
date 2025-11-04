import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Assignments from "./pages/Assignments";
import SubmitAssignment from "./pages/SubmitAssignment";
import Dashboard from "./pages/Dashboard";
import { AssignmentProvider } from "./context/AssignmentContext";

export default function App() {
  return (
    <AssignmentProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow container mx-auto p-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/assignments" element={<Assignments />} />
              <Route path="/submit" element={<SubmitAssignment />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AssignmentProvider>
  );
}
