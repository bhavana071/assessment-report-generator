import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [scores, setScores] = useState(["", "", ""]);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  const handleChange = (index, value) => {
    const updatedScores = [...scores];
    updatedScores[index] = value;
    setScores(updatedScores);
  };

  const generateReport = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/generate-report",
        { scores }
      );

      setReport(response.data);
      setError("");
    } catch (err) {
      setReport(null);
      setError("Assessment Incomplete");
    }
  };

  return (
    <div className="container">
      <h1>Assessment Report Generator</h1>

      {scores.map((score, index) => (
        <input
          key={index}
          type="number"
          min="0"
          max="100"
          placeholder={`Assessment ${index + 1}`}
          value={score}
          onChange={(e) =>
            handleChange(index, e.target.value)
          }
        />
      ))}

      <button onClick={generateReport}>
        Generate Report
      </button>

      {error && (
        <p className="error">{error}</p>
      )}

      {report && (
        <div className="report">
          <h3>Generated Report</h3>

          <p>
            <strong>Overall Score:</strong>{" "}
            {report.overall_score}
          </p>

          <p>
            <strong>Performance:</strong>{" "}
            {report.performance_summary}
          </p>

          <p>
            <strong>Recommendation:</strong>{" "}
            {report.recommendation}
          </p>

          <pre>
            {JSON.stringify(report, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default App;