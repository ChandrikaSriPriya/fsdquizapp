import { useEffect, useState } from "react";
import { adminAPI, quizAPI, authAPI } from "../utils/api";

export default function AdminDashboard() {
  const [results, setResults] = useState([]);
  const [courseName, setCourseName] = useState("");
  const [questions, setQuestions] = useState([{ question: "", options: ["", "", "", ""], correctAnswer: "" }]);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await adminAPI.getAllResults();
        setResults(data);
      } catch (err) {
        alert(err.message || "Failed to fetch results");
      }
    };
    fetchResults();
  }, []);

  const handleAddQuiz = async () => {
    try {
      await quizAPI.createQuiz({ courseName, questions });
      alert("Quiz added successfully");
    } catch (err) {
      alert(err.message || "Failed to add quiz");
    }
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <h3>Add Quiz</h3>
      <input
        type="text"
        placeholder="Course Name"
        value={courseName}
        onChange={(e) => setCourseName(e.target.value)}
      />
      {questions.map((q, idx) => (
        <div key={idx}>
          <input
            type="text"
            placeholder="Question"
            value={q.question}
            onChange={(e) => {
              const newQ = [...questions];
              newQ[idx].question = e.target.value;
              setQuestions(newQ);
            }}
          />
          {q.options.map((opt, i) => (
            <input
              key={i}
              type="text"
              placeholder={`Option ${i + 1}`}
              value={opt}
              onChange={(e) => {
                const newQ = [...questions];
                newQ[idx].options[i] = e.target.value;
                setQuestions(newQ);
              }}
            />
          ))}
          <input
            type="text"
            placeholder="Correct Answer"
            value={q.correctAnswer}
            onChange={(e) => {
              const newQ = [...questions];
              newQ[idx].correctAnswer = e.target.value;
              setQuestions(newQ);
            }}
          />
        </div>
      ))}
      <button
        onClick={() =>
          setQuestions([...questions, { question: "", options: ["", "", "", ""], correctAnswer: "" }])
        }
      >
        Add Question
      </button>
      <button onClick={handleAddQuiz}>Submit Quiz</button>

      <h3>User Performance</h3>
      <table border="1">
        <thead>
          <tr>
            <th>User</th>
            <th>Email</th>
            <th>Course</th>
            <th>Score</th>
            <th>Attempted At</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r._id}>
              <td>{r.userId.name}</td>
              <td>{r.userId.email}</td>
              <td>{r.quizId.courseName}</td>
              <td>{r.score}</td>
              <td>{new Date(r.attemptedAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
