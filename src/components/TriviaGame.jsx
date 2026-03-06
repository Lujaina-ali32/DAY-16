import React, { useState } from "react";

export default function TriviaGame({ themeColor }) {
  const questions = [
    { q: "Which language runs in the browser?", options: ["Python", "C++", "JavaScript", "Java"], answer: "JavaScript" },
    { q: "What does CSS stand for?", options: ["Cascading Style Sheets","Computer Style Sheet","Creative Style Sheet","Colorful Style Sheet"], answer: "Cascading Style Sheets" },
    { q: "React is a ___ library?", options: ["Database","Frontend","Backend","Operating System"], answer: "Frontend" }
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleAnswer = option => {
    if(option === questions[current].answer){
      setScore(prev => prev + 1);
      setShowConfetti(true);
      setTimeout(()=>setShowConfetti(false), 1800);
    }
    if(current + 1 < questions.length) setCurrent(prev => prev + 1);
    else setCurrent(null);
  };

  return (
    <div className="trivia-game flex flex-col items-center gap-5 relative">
      {showConfetti && <div className="confetti">🎉</div>}
      {current !== null ? (
        <>
          <div className="text-lg font-bold">{questions[current].q}</div>
          <div className="flex flex-col gap-3 w-full max-w-md">
            {questions[current].options.map(opt => (
              <button
                key={opt}
                className="btn"
                style={{ backgroundColor: themeColor }}
                onClick={() => handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
          <div className="mt-2 font-semibold text-lg">Score: {score}/{questions.length}</div>
        </>
      ) : (
        <div className="text-xl font-bold">Quiz Finished! Your score: {score}/{questions.length}</div>
      )}
    </div>
  );
}