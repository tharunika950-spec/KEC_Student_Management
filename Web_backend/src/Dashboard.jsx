function Dashboard({ students, onNavigate }) {
  const totalStudents = students.length;
  const averageAge = totalStudents
    ? (students.reduce((sum, student) => sum + student.age, 0) / totalStudents).toFixed(1)
    : 0;

  const studentDomains = [...new Set(students.map((student) => student.email.split("@").pop()))];

  return (
    <section className="dashboard-page">
      <div className="dashboard-overview">
        <article className="stat-card">
          <p>Total Students</p>
          <h3>{totalStudents}</h3>
        </article>
        <article className="stat-card">
          <p>Average Age</p>
          <h3>{averageAge}</h3>
        </article>
        <article className="stat-card">
          <p>Email Domains</p>
          <h3>{studentDomains.join(", ") || "None"}</h3>
        </article>
      </div>

      <div className="dashboard-panel">
        <div>
          <h2>Manage your students</h2>
          <p>
            Track student records, edit details, and keep the roster up to date from a single dashboard.
          </p>
        </div>
        <button className="primary-btn" type="button" onClick={() => onNavigate("students")}>
          Go to Student List
        </button>
      </div>

      <div className="recent-list">
        <h3>Recent Students</h3>
        <ul>
          {students.slice(0, 4).map((student) => (
            <li key={student.id}>
              <span>{student.name}</span>
              <small>{student.email}</small>
            </li>
          ))}
          {students.length === 0 && <li>No student records yet.</li>}
        </ul>
      </div>
    </section>
  );
}

export default Dashboard;
