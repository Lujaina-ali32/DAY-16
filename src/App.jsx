import React, { useState } from "react";
import Tabs from "./components/Tabs";
import MemoryGame from "./components/MemoryGame";
import ReactionGame from "./components/ReactionGame";
import TriviaGame from "./components/TriviaGame";
import "./App.css";

export default function App() {
  const [themeColor, setThemeColor] = useState("#4D96FF");
  const [activeTab, setActiveTab] = useState("Memory");

  const games = {
    Memory: <MemoryGame themeColor={themeColor} />,
    Reaction: <ReactionGame themeColor={themeColor} />,
    Trivia: <TriviaGame themeColor={themeColor} />
  };

  const colors = ["#4D96FF", "#6BCB77", "#FF6B6B", "#FFD93D", "#9B5DE5", "#FF7F50", "#00CED1"];

  return (
    <div className="app-wrapper">
      <div className="animated-bg"></div>

      <div className="app">
        <header className="header">
          <h1>🎮 Mini Game Hub 🎮</h1>
        </header>

        <div className="theme-switcher">
          {colors.map(c => (
            <span
              key={c}
              className="color-dot"
              style={{ backgroundColor: c }}
              onClick={() => setThemeColor(c)}
            />
          ))}
        </div>

        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} themeColor={themeColor} />

        <div
          className="game-container"
          style={{
            background: `linear-gradient(135deg, ${themeColor}40, ${themeColor}90, #ffffff10)`,
            boxShadow: `0 20px 50px ${themeColor}60`
          }}
        >
          {games[activeTab]}
        </div>
      </div>
    </div>
  );
}