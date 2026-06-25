import { useState, useRef } from "react";
import "./App.css";
import Dashboard from "./Dashboard.jsx";

function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [students, setStudents] = useState([
    { id: 1, name: "Arun", age: 20, email: "arun@gmail.com" },
    { id: 2, name: "Priya", age: 21, email: "priya@gmail.com" },
    { id: 3, name: "Karthik", age: 22, email: "karthik@gmail.com" },
  ]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [viewStudent, setViewStudent] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("success");
  const notificationTimeout = useRef(null);

  const notify = (text, type = "success") => {
    setMessage(text);
    setMessageType(type);
    if (notificationTimeout.current) {
      window.clearTimeout(notificationTimeout.current);
    }
    notificationTimeout.current = window.setTimeout(() => {
      setMessage("");
    }, 2700);
  };

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase().trim();
    return (
      student.name.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query)
    );
  });

  const totalStudents = students.length;
  const averageAge = totalStudents
    ? (students.reduce((sum, student) => sum + student.age, 0) / totalStudents).toFixed(1)
    : "0";

  const resetForm = () => {
    setName("");
    setAge("");
    setEmail("");
    setEditingId(null);
  };

  const handleAddStudent = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const parsedAge = Number(age);

    if (!trimmedName || !trimmedEmail || !age || Number.isNaN(parsedAge) || parsedAge <= 0) {
      alert("Please provide valid name, age, and email.");
      return;
    }

    if (editingId !== null) {
      setStudents((prevStudents) =>
        prevStudents.map((student) =>
          student.id === editingId
            ? { ...student, name: trimmedName, age: parsedAge, email: trimmedEmail }
            : student
        )
      );
      resetForm();
      notify("Student updated successfully.", "success");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: trimmedName,
      age: parsedAge,
      email: trimmedEmail,
    };

    setStudents((prevStudents) => [newStudent, ...prevStudents]);
    resetForm();
    notify("Student added successfully.", "success");
  };

  const handleView = (student) => {
    setViewStudent(student);
  };

  const handleEdit = (studentId) => {
    const studentToEdit = students.find((student) => student.id === studentId);
    if (!studentToEdit) return;

    setName(studentToEdit.name);
    setAge(String(studentToEdit.age));
    setEmail(studentToEdit.email);
    setEditingId(studentId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (studentId) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId)
    );
    notify("Student removed successfully.", "error");
  };

  return (
    <div className="page-shell">
      <div className="background-blobs">
        <span className="blob blob1" />
        <span className="blob blob2" />
        <span className="blob blob3" />
      </div>
      <div className="container">
        <div className="header-row">
          <div>
            <p className="eyebrow">Easy student tracking</p>
            <h1>Student Management System</h1>
          </div>
          <div className="badge">{students.length} Students</div>
        </div>

        <div className="page-tabs">
          <button
            className={activePage === "dashboard" ? "tab active" : "tab"}
            onClick={() => setActivePage("dashboard")}
          >
            Dashboard
          </button>
          <button
            className={activePage === "students" ? "tab active" : "tab"}
            onClick={() => setActivePage("students")}
          >
            Student List
          </button>
        </div>

        {message && (
          <div className={`toast ${messageType}`}>
            {message}
          </div>
        )}

        {activePage === "dashboard" ? (
          <Dashboard students={students} onNavigate={setActivePage} />
        ) : (
          <>
            <div className="dashboard-header">
              <div>
                <p className="eyebrow">Manage roster</p>
                <h2>Student Directory</h2>
              </div>
              <div className="search-group">
                <input
                  className="search-input"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name or email"
                />
              </div>
            </div>

            <div className="stat-strip">
              <div>
                <span>Total</span>
                <strong>{totalStudents}</strong>
              </div>
              <div>
                <span>Average Age</span>
                <strong>{averageAge}</strong>
              </div>
              <div>
                <span>Active Students</span>
                <strong>{filteredStudents.length}</strong>
              </div>
            </div>

            <div className="form-card">
              <div className="form-header">
                <div>
                  <p className="eyebrow">{editingId !== null ? "Edit Student" : "Add Student"}</p>
                  <h2>{editingId !== null ? "Update Student" : "New Student"}</h2>
                </div>
                {editingId !== null && (
                  <button type="button" className="secondary-btn cancel-btn" onClick={resetForm}>
                    Cancel Edit
                  </button>
                )}
              </div>

              <form className="student-form" onSubmit={handleAddStudent}>
                <div className="input-grid">
                  <label className="form-group">
                    <span>Name</span>
                    <input
                      className="form-control"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Enter name"
                    />
                  </label>

                  <label className="form-group">
                    <span>Age</span>
                    <input
                      className="form-control"
                      type="number"
                      min="1"
                      value={age}
                      onChange={(event) => setAge(event.target.value)}
                      placeholder="Enter age"
                    />
                  </label>

                  <label className="form-group full-width">
                    <span>Email</span>
                    <input
                      className="form-control"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="Enter email"
                    />
                  </label>
                </div>

                <button type="submit" className="primary-btn submit-btn">
                  {editingId !== null ? "Update Student" : "Add Student"}
                </button>
              </form>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.name}</td>
                      <td>{student.age}</td>
                      <td>{student.email}</td>
                      <td>
                        <button className="action-btn view" onClick={() => handleView(student)}>
                          View
                        </button>
                        <button className="action-btn edit" onClick={() => handleEdit(student.id)}>
                          Edit
                        </button>
                        <button className="action-btn delete" onClick={() => handleDelete(student.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredStudents.length === 0 ? (
                <div className="empty-state">
                  {search ? "No matching students found." : "No students available. Add a student to begin."}
                </div>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
