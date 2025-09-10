import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

interface HomeProps {
  difficulty: string;
  setDifficulty: React.Dispatch<React.SetStateAction<string>>;
  questions: string;
  setQuestions: React.Dispatch<React.SetStateAction<string>>;
}

const Home: React.FC<HomeProps> = ({ difficulty, setDifficulty, questions, setQuestions }) => {
  const handleClick = (e: React.MouseEvent) : void => {
    if (!difficulty || !questions) {
      e.preventDefault(); 
      alert("Please select difficulty and enter number of questions!");
    }
  };
  return (
    <div className="main">
      <div className="inner-main">
        <h1>React Quiz</h1>
        <div className="info-main">
          <label>Choose Difficulty:</label><br />
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="">Choose your level: </option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>
        </div>
        <div className="info-main">
          <label>Enter number of Questions: </label><br />
          <input
            type="number"
            value={questions}
            placeholder="How many questions you want: "
            onChange={(e) => setQuestions(e.target.value)}
          />
          <button>
            <Link
              to="/quiz"
              onClick={handleClick}
              style={{ textDecoration: "none", color: "white" }}
            >
              Start Quiz
            </Link>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
