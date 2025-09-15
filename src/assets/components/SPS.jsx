import React, { useState } from "react";
import "./SPS.css"; // optional for styling

function SPS() {
  const choices = ["rock", "paper", "scissors"];
  const [result, setResult] = useState("");

  const playGame = (userChoice) => {
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    if (userChoice === computerChoice) {
      setResult(`Draw! Both chose ${userChoice}`);
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      setResult(`You Win! 🎉 ${userChoice} beats ${computerChoice}`);
    } else {
      setResult(`You Lose! 😢 ${computerChoice} beats ${userChoice}`);
    }
  };

  return (
    <div className="sps-container">
      <h1>Stone Paper Scissors</h1>
      <div className="buttons">
        {choices.map((choice) => (
          <button key={choice} onClick={() => playGame(choice)}>
            {choice}
          </button>
        ))}
      </div>
      <h2>{result}</h2>
    </div>
  );
}

export default SPS;
