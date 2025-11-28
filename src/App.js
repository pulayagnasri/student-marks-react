import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { name: "Ram", subject: "Maths", score: 88 },
    { name: "Sita", subject: "Science", score: 92 },
    { name: "Raju", subject: "English", score: 76 },
    { name: "Lilly", subject: "Maths", score: 95 },
    { name: "Kiran", subject: "Science", score: 67 }
  ]);

  const [filterSubject, setFilterSubject] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");

  const [sortColumn, setSortColumn] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  // Sorting Function
  const sortTable = (column) => {
    let order = sortOrder === "asc" ? "desc" : "asc";
    setSortOrder(order);
    setSortColumn(column);

    const sorted = [...students].sort((a, b) => {
      if (order === "asc") return a[column] > b[column] ? 1 : -1;
      else return a[column] < b[column] ? 1 : -1;
    });

    setStudents(sorted);
  };

  // Filtering Logic
  const filteredStudents = students.filter((s) => {
    return (
      (filterSubject === "" || s.subject === filterSubject) &&
      (minScore === "" || s.score >= minScore) &&
      (maxScore === "" || s.score <= maxScore)
    );
  });

  return (
    <div className="container">
      <h1>Student Marks Table</h1>

      {/* Filters */}
      <div className="filters">
        <select onChange={(e) => setFilterSubject(e.target.value)}>
          <option value="">All Subjects</option>
          <option value="Maths">Maths</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
        </select>

        <input type="number" placeholder="Min Score" onChange={(e) => setMinScore(e.target.value)} />
        <input type="number" placeholder="Max Score" onChange={(e) => setMaxScore(e.target.value)} />
      </div>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th onClick={() => sortTable("name")}>Name ⬍</th>
            <th onClick={() => sortTable("subject")}>Subject ⬍</th>
            <th onClick={() => sortTable("score")}>Score ⬍</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map((s, index) => (
            <tr key={index}>
              <td>{s.name}</td>
              <td>{s.subject}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
