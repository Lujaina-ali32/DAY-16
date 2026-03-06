import React, { useState } from "react";

export default function ReactionGame({ themeColor }) {
  const [message, setMessage] = useState("Click Start to begin!");
  const [startTime, setStartTime] = useState(null);
  const [reactTime, setReactTime] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [buttonColor, setButtonColor] = useState("#ccc");

  const startGame = () => {
    setMessage("⏳ Wait for green...");
    setReactTime(null);
    setWaiting(true);
    setButtonColor("#ccc");

    const delay = Math.random() * 2500 + 1500;
    setTimeout(() => {
      setMessage("💚 CLICK NOW!");
      setStartTime(Date.now());
      setWaiting(false);
      setButtonColor(themeColor);
    }, delay);
  };

  const handleClick = () => {
    if (waiting) {
      setMessage("⛔ Too soon! Wait for green.");
      return;
    }
    if (startTime) {
      const time = Date.now() - startTime;
      setReactTime(time);

      if (time < 200) setMessage(`🚀 Lightning! ${time}ms`);
      else if (time < 400) setMessage(`⚡ Great! ${time}ms`);
      else setMessage(`👍 Not bad: ${time}ms`);
      if (time < 300) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 1800);
      }
      setStartTime(null);
      setButtonColor("#ccc");
    }
  };

  return (
    <div className="reaction-game relative w-full max-w-lg mx-auto p-6 md:p-8 flex flex-col items-center gap-6 
      bg-linear-to-br from-white/90 via-white/70 to-white/90 rounded-3xl shadow-2xl transition-all duration-500
      border-4 border-transparent hover:border-[${themeColor}]">
      
      {showConfetti && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-yellow-100 border-2 border-yellow-400 rounded-xl shadow-lg text-yellow-600 font-bold animate-bounce text-lg md:text-xl">
          🎉 Reaction Boost!
        </div>
      )}

      <div className="text-center text-lg md:text-2xl font-extrabold text-gray-800 animate-pulse">
        {message}
      </div>

     
      <div className="flex flex-wrap justify-center gap-4 w-full">
        <button
          className="btn w-28 md:w-36 py-3 md:py-4 font-bold text-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{ background: buttonColor, boxShadow: `0 6px 15px ${themeColor}80` }}
          onClick={startGame}
        >
          Start
        </button>
        <button
          className="btn w-28 md:w-36 py-3 md:py-4 font-bold text-white rounded-xl shadow-md transform transition-all duration-300 hover:scale-110 hover:shadow-xl"
          style={{ background: buttonColor, boxShadow: `0 6px 15px ${themeColor}80` }}
          onClick={handleClick}
        >
          Click!
        </button>
      </div>

      {reactTime && (
        <div className="text-lg md:text-xl font-semibold mt-2 animate-pulse">
          ⏱ Your Reaction Time:{" "}
          <span className="text-[${themeColor}] font-bold">{reactTime}ms</span>
        </div>
      )}
    </div>
  );
}