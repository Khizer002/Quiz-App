import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Quiz from "./components/Quiz";

function App() {
  const [difficulty, setDifficulty] = useState<string>("");
  const [questions, setQuestions] = useState<string>("");

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              difficulty={difficulty}
              setDifficulty={setDifficulty}
              questions={questions}
              setQuestions={setQuestions}
            />
          }
        />
        <Route path="/quiz" element={<Quiz difficulty={difficulty} questions={questions}/>} />
      </Routes>
    </Router>
  );
}

export default App;
