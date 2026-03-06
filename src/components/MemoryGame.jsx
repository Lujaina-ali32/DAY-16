import React, { useState, useEffect } from "react";

export default function MemoryGame({ themeColor }) {
  const initialCards = ["🍎", "🍌", "🍇", "🍎", "🍌", "🍇"].sort(() => Math.random() - 0.5);
  const [cards, setCards] = useState(
    initialCards.map((val, i) => ({ id: i, val, flipped: false, matched: false }))
  );
  const [first, setFirst] = useState(null);
  const [second, setSecond] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [achievement, setAchievement] = useState("");

  const flipCard = (idx) => {
    if (cards[idx].flipped || second) return;
    let newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    if (first === null) setFirst(idx);
    else setSecond(idx);
  };

  useEffect(() => {
    if (first !== null && second !== null) {
      let newCards = [...cards];
      if (newCards[first].val === newCards[second].val) {
        newCards[first].matched = true;
        newCards[second].matched = true;
        setCards(newCards);
        setAchievement("🎉 Match Found!");
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 1800);
      } else {
        setTimeout(() => {
          newCards[first].flipped = false;
          newCards[second].flipped = false;
          setCards(newCards);
        }, 900);
      }
      setFirst(null);
      setSecond(null);
    }
  }, [second, cards, first]);

  return (
    <div className="memory-game relative w-full">
     
      {showConfetti && (
        <div className="confetti absolute top-0 left-1/2 transform -translate-x-1/2 text-2xl md:text-3xl font-bold animate-confetti">
          {achievement}
        </div>
      )}

   
      <div className="grid gap-4 justify-center mx-auto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(60px, 1fr))" }}>
        {cards.map((card) => (
          <div
            key={card.id}
            className={`flex items-center justify-center rounded-xl cursor-pointer transform transition-all duration-300 hover:scale-110 
              ${card.flipped || card.matched ? "scale-105 shadow-xl" : "scale-100 shadow-md"}
              bg-linear-to-tr from-white to-gray-100
            `}
            onClick={() => flipCard(card.id)}
            style={{
              aspectRatio: "1/1",
              fontSize: "2rem",
              boxShadow: card.flipped || card.matched
                ? `0 10px 30px ${themeColor}80`
                : "0 4px 12px rgba(0,0,0,0.15)",
              transition: "all 0.3s ease",
            }}
          >
            {card.flipped || card.matched ? card.val : "❓"}
          </div>
        ))}
      </div>

      <style>
        {`
        @keyframes confetti {
          0% { transform: translateX(-50%) translateY(0) rotate(0deg); opacity:1; }
          100% { transform: translateX(-50%) translateY(120px) rotate(360deg); opacity:0; }
        }
        .animate-confetti {
          animation: confetti 1.8s ease-out forwards;
          color: gold;
        }
        `}
      </style>
    </div>
  );
}