import React, { useEffect, useState } from "react";
import he from "he";
import { useNavigate, type NavigateFunction } from "react-router-dom";
import "./Quiz.css";
import { getQuestions } from "../services/service-api";
import type { resultsType } from "./../services/types";

type QuizProps = {
  difficulty: string;
  questions: string;
};

const Quiz: React.FC<QuizProps> = ({ difficulty, questions }) => {
  const navigate: NavigateFunction = useNavigate();
  const [count, setCount] = useState<number>(0);
  const [index, setIndex] = useState<number>(0);
  const [output, setOutput] = useState<resultsType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selected, setSelected] = useState<string>("");

  useEffect(() => {
    if (difficulty && questions) {
      (async function () {
        setLoading(true);
        const data: resultsType[] = await getQuestions(
          difficulty,
          Number(questions)
        );
        setOutput(data);
        setLoading(false);
      })();
    }
  }, [difficulty, questions]);

  const current: resultsType | undefined = output[index];

  const handleAnswer = (ans: string) => {
    setSelected(ans);
  };

  const handleNext = (): void => {
    if (current && selected === current.correct_answer) {
      setCount((prev) => prev + 1);
    }
    setSelected(""); // reset selection
    if (index < Number(questions) - 1) {
      setIndex((prev) => prev + 1);
    } else {
      setIndex(Number(questions)); 
    }
  };

  const handleEnd = (): void => {
    navigate("/");
  };

  return (
    <div className="main">
      <div className="quiz-box">
        {loading ? (
          <p className="loading">Loading...</p>
        ) : index < Number(questions) && current ? (
          <>
            <h2 className="question-count">
              Question {index + 1} / {questions}
            </h2>
            <h3 className="score">Score: {count}</h3>

            <p className="question-text">{he.decode(current.question)}</p>

            <div className="options">
              {current.incorrect_answers
                .concat(current.correct_answer)
                .sort(() => Math.random() - 0.5)
                .map((ans, idx) => (
                  <label
                    key={idx}
                    className={`option-label ${selected === ans ? "selected" : ""}`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={ans}
                      checked={selected === ans}
                      onChange={() => handleAnswer(ans)}
                    />
                    {he.decode(ans)}
                  </label>
                ))}
              <button className="next-btn" onClick={handleNext} disabled={!selected}>
                Submit
              </button>
            </div>
          </>
        ) : (
          <div className="end">
            <h2>Quiz Finished!</h2>
            <h3>Your Score: {count} / {questions}</h3>
            <button className="option-btn" onClick={handleEnd}>
              Go to Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Quiz;
