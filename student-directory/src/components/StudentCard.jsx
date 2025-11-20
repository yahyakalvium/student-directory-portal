export default function StudentCard({
  name,
  rollNumber,
  course,
  email,
  skills,
  isActive
}) {
  return (
    <article className="student-card">
      <div className="card-header">
        <h3>{name}</h3>
        <span className={`status-badge ${isActive ? "active" : "inactive"}`}>
          {isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <div className="card-body">
        <p><strong>Roll:</strong> {rollNumber}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Email:</strong> <a href={`mailto:${email}`}>{email}</a></p>

        <div className="skills">
          <strong>Skills:</strong>
          <div className="skill-list">
            {skills.map((skill, idx) => (
              <span className="skill-tag" key={`${rollNumber}-skill-${idx}`}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
