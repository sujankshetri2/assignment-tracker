import { useState } from "react";
import "./App.css";

const subjectList = ["All", "Maths", "Physics", "Chemistry", "English", "Computer Science"];

export default function App() {
  const [assignments, setAssignments] = useState([
    { id: 1, title: "Algebra Homework", subject: "Maths", dueDate: "2026-06-10", status: "Submitted" },
    { id: 2, title: "Light and Optics", subject: "Physics", dueDate: "2026-06-15", status: "Late" },
    { id: 3, title: "Essay Writing", subject: "English", dueDate: "2026-06-20", status: "Pending" },
  ]);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Maths");
  const [dueDate, setDueDate] = useState("");
  const [filter, setFilter] = useState("All");

  function addAssignment() {
    if (!title || !dueDate) return alert("Please fill all fields");
    setAssignments([...assignments, { id: Date.now(), title, subject, dueDate, status: "Pending" }]);
    setTitle("");
    setSubject("Maths");
    setDueDate("");
  }

  function changeStatus(id, status) {
    setAssignments(assignments.map(a => a.id === id ? { ...a, status } : a));
  }

  function deleteAssignment(id) {
    setAssignments(assignments.filter(a => a.id !== id));
  }

  const filtered = filter === "All" ? assignments : assignments.filter(a => a.subject === filter);

  const submitted = assignments.filter(a => a.status === "Submitted").length;
  const pending = assignments.filter(a => a.status === "Pending").length;
  const late = assignments.filter(a => a.status === "Late").length;

  return (
    <div className="container">
      <h2 className="header">Assignment Submission Tracker</h2>

      <div className="summary">
        <div className="card submitted">
          <div className="card-count">{submitted}</div>
          <div className="card-label">Submitted</div>
        </div>
        <div className="card pending">
          <div className="card-count">{pending}</div>
          <div className="card-label">Pending</div>
        </div>
        <div className="card late">
          <div className="card-count">{late}</div>
          <div className="card-label">Late</div>
        </div>
      </div>

      <div className="form-box">
        <h4 className="form-title">Add Assignment</h4>
        <div className="form-row">
          <input
            className="input"
            placeholder="Assignment title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
          <select className="input" value={subject} onChange={e => setSubject(e.target.value)}>
            {subjectList.filter(s => s !== "All").map(s => <option key={s}>{s}</option>)}
          </select>
          <input
            className="input"
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
          <button className="btn-add" onClick={addAssignment}>Add</button>
        </div>
      </div>

      <div className="filter-row">
        <label className="filter-label">Filter by Subject:</label>
        <select className="input" value={filter} onChange={e => setFilter(e.target.value)}>
          {subjectList.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>

      <table className="table">
        <thead>
          <tr className="table-head">
            <th>Title</th>
            <th>Subject</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Change Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr><td colSpan={6} className="empty">No assignments found.</td></tr>
          ) : filtered.map(a => (
            <tr key={a.id} className="table-row">
              <td>{a.title}</td>
              <td>{a.subject}</td>
              <td>{a.dueDate}</td>
              <td>
                <span className={`badge ${a.status.toLowerCase()}`}>{a.status}</span>
              </td>
              <td>
                <select
                  className="input small"
                  value={a.status}
                  onChange={e => changeStatus(a.id, e.target.value)}
                >
                  <option>Submitted</option>
                  <option>Pending</option>
                  <option>Late</option>
                </select>
              </td>
              <td>
                <button className="btn-delete" onClick={() => deleteAssignment(a.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}