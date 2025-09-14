import React from "react";

const Achievements = () => {
  const list = [
    "Solved 300+ coding problems on Leetcode & GFG",
    "2 Star Coder at Leetcode",
    "Rank 57 at GeeksForGeeks (Institute)",
    "Participated in Codify Rumble (IIT Roorkee, 2024)",
    "Participated in Flipkart GRiD 6.0 (Information Security Challenge, 2024)"
  ];

  return (
    <section id="achievements" className="py-20 px-6 bg-gray-100">
      <h2 className="text-3xl font-bold text-blue-600 text-center mb-10">Achievements</h2>
      <ul className="max-w-4xl mx-auto space-y-4 text-gray-700 text-lg">
        {list.map((item, index) => (
          <li key={index} className="bg-white shadow p-4 rounded-lg">{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default Achievements;
