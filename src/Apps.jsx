import { useState } from "react";
import "./App.css";

function Apps() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "React Basics", subject: "Web Dev", dueDate: "2026-04-25", status: "Submitted" },
    { id: 2, title: "DBMS Lab", subject: "DBMS", dueDate: "2026-04-23", status: "Late" },
    { id: 3, title: "OS Notes", subject: "OS", dueDate: "2026-04-27", status: "Pending" }
  ]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  // Add assignment
  const addAssignment = (e) => {
    e.preventDefault();
    if (!title || !subject || !dueDate) return;
    
    const newAssignment = {
      id: Date.now(),
      title,
      subject,
      dueDate,
      status: "Pending"
    };
    setAssignments([...assignments, newAssignment]);
    setTitle(""); setSubject(""); setDueDate("");
  };

  // Mark status change
  const updateStatus = (id, newStatus) => {
    setAssignments(assignments.map(a => 
      a.id === id ? { ...a, status: newStatus } : a
    ));
  };

  // Filter by subject
  const filtered = filter === "All" 
    ? assignments 
    : assignments.filter(a => a.subject === filter);

  // Dashboard counts
  const submitted = assignments.filter(a => a.status === "Submitted").length;
  const pending = assignments.filter(a => a.status === "Pending").length;
  const late = assignments.filter(a => a.status === "Late").length;
  const subjects = [...new Set(assignments.map(a => a.subject))];

  return (
    <div className="container">
      <h1>📚 Assignment Submission Tracker</h1>

      {/* Dashboard Summary */}
      <div className="dashboard">
        <div className="card green">Submitted: {submitted}</div>
        <div className="card yellow">Pending: {pending}</div>
        <div className="card red">Late: {late}</div>
      </div>

      {/* Add Form */}
      <form onSubmit={addAssignment} className="form">
        <input 
          placeholder="Assignment Title" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
        />
        <input 
          placeholder="Subject" 
          value={subject} 
          onChange={(e) => setSubject(e.target.value)} 
          required 
        />
        <input 
          type="date" 
          value={dueDate} 
          onChange={(e) => setDueDate(e.target.value)} 
          required 
        />
        <button type="submit">Add Assignment</button>
      </form>

      {/* Filter */}
      <div className="filter">
        <label>Filter by Subject: </label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          {subjects.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Assignment List */}
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(a => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.subject}</td>
              <td>{a.dueDate}</td>
              <td className={a.status.toLowerCase()}>{a.status}</td>
              <td>
                <select 
                  value={a.status} 
                  onChange={(e) => updateStatus(a.id, e.target.value)}
                >
                  <option>Pending</option>
                  <option>Submitted</option>
                  <option>Late</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Apps;