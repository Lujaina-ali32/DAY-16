import React from "react";

export default function Tabs({ activeTab, setActiveTab, themeColor }) {
  const tabNames = ["Memory", "Reaction", "Trivia"];

  return (
    <div className="flex justify-center gap-4 mb-6 flex-wrap">
      {tabNames.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`px-6 py-2 md:px-8 md:py-3 font-semibold rounded-full transition-all duration-300 transform 
            ${
              activeTab === tab
                ? "shadow-lg scale-105"
                : "hover:scale-105 hover:shadow-md"
            }`}
          style={{
            backgroundColor: activeTab === tab ? themeColor : "rgba(0,0,0,0.1)",
            color: activeTab === tab ? "#fff" : "#333",
            border: activeTab === tab ? `2px solid ${themeColor}` : "2px solid transparent",
          }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}