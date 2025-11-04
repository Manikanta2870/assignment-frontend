import React, { createContext, useContext, useState } from "react";

const AssignmentContext = createContext();

export const useAssignments = () => useContext(AssignmentContext);

export const AssignmentProvider = ({ children }) => {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "DBMS Project", status: "Pending", deadline: "2025-11-10" },
    { id: 2, title: "OOP Java Report", status: "Submitted", deadline: "2025-11-07" }
  ]);

  const addAssignment = (assignment) => {
    const id = Date.now();
    setAssignments(prev => [{ id, ...assignment }, ...prev]);
  };

  const updateAssignment = (id, patch) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...patch } : a));
  };

  return (
    <AssignmentContext.Provider value={{ assignments, addAssignment, updateAssignment }}>
      {children}
    </AssignmentContext.Provider>
  );
};
