import React from "react";
import StudentCard from "./components/StudentCard.jsx";

const activeStudents = [
  {
    name: "Aarav Patel",
    rollNumber: "A1001",
    course: "Full Stack Development",
    email: "aarav.patel@example.com",
    skills: ["JavaScript", "React", "Node.js", "Git"],
    isActive: true
  },
  {
    name: "Maya Rao",
    rollNumber: "A1002",
    course: "Full Stack Development",
    email: "maya.rao@example.com",
    skills: ["HTML", "CSS", "React", "TypeScript"],
    isActive: true
  },
  {
    name: "Rohan Singh",
    rollNumber: "A1003",
    course: "Full Stack Development",
    email: "rohan.singh@example.com",
    skills: ["JavaScript", "Express", "MongoDB", "React"],
    isActive: true
  },
  {
    name: "Neha Verma",
    rollNumber: "A1004",
    course: "Full Stack Development",
    email: "neha.verma@example.com",
    skills: ["Node.js", "GraphQL", "React", "Docker"],
    isActive: true
  }
];

const alumni = [
  {
    name: "Priya Sharma",
    rollNumber: "B2001",
    course: "Full Stack Development",
    email: "priya.sharma@example.com",
    skills: ["JavaScript", "React", "Firebase"],
    isActive: false
  },
  {
    name: "Karthik Iyer",
    rollNumber: "B2002",
    course: "Full Stack Development",
    email: "karthik.iyer@example.com",
    skills: ["Python", "Django", "React"],
    isActive: false
  },
  {
    name: "Simran Kaur",
    rollNumber: "B2003",
    course: "Full Stack Development",
    email: "simran.kaur@example.com",
    skills: ["Java", "Spring", "React"],
    isActive: false
  }
];

// combine arrays for stats
const allStudents = [...activeStudents, ...alumni];

function mostCommonSkill(students) {
  const freq = {};
  students.forEach(s => {
    s.skills.forEach(skill => {
      const key = skill.trim();
      freq[key] = (freq[key] || 0) + 1;
    });
  });
  // find highest
  let maxSkill = null;
  let maxCount = 0;
  Object.entries(freq).forEach(([skill, count]) => {
    if (count > maxCount) {
      maxCount = count;
      maxSkill = skill;
    }
  });
  return maxSkill || "N/A";
}

export default function App() {
  const total = allStudents.length;
  const activeCount = activeStudents.length;
  const alumniCount = alumni.length;
  const commonSkill = mostCommonSkill(allStudents);

  return (
    <div className="container">
      <header className="header">
        <h1>Student Directory 2025</h1>
        <p className="subtitle">Full Stack Development Batch</p>
      </header>

      <section className="stats">
        <h2>Directory Statistics</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <strong>Total Students</strong>
            <p>{total}</p>
          </div>
          <div className="stat-card">
            <strong>Active</strong>
            <p>{activeCount}</p>
          </div>
          <div className="stat-card">
            <strong>Alumni</strong>
            <p>{alumniCount}</p>
          </div>
          <div className="stat-card">
            <strong>Most Common Skill</strong>
            <p>{commonSkill}</p>
          </div>
        </div>
      </section>

      <main>
        <section className="group">
          <h2>Active Students</h2>
          <div className="cards-grid">
            {activeStudents.map(student => (
              <StudentCard key={student.rollNumber} {...student} />
            ))}
          </div>
        </section>

        <section className="group">
          <h2>Alumni</h2>
          <div className="cards-grid">
            {alumni.map(student => (
              <StudentCard key={student.rollNumber} {...student} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>Institute: ABC Institute of Technology</div>
        <div>Contact: directory@abcit.edu</div>
        <div>© 2025 Student Portal</div>
      </footer>
    </div>
  );
}
