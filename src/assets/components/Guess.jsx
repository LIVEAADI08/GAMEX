import React, { useState } from "react";
import "./Guess.css";

function Guess() {
  const [random] = useState(Math.floor(Math.random() * 100) + 1);
  const [num, setNum] = useState("");
  const [message, setMessage] = useState("");

  const checkGuess = () => {
    const guess = parseInt(num);
    if (guess === random) {
      setMessage("🎉 You guessed the right number!");
    } else if (guess > random) {
      setMessage("Too high! Try again.");
    } else {
      setMessage("Too low! Try again.");
    }
  };

  return (
    <div className="container">
      <h1>Guess the Number (1–100)</h1>
      <input
        type="number"
        value={num}
        onChange={(e) => setNum(e.target.value)}
        placeholder="Enter your guess"
      />
      <button onClick={checkGuess}>Guess</button>
      <p>{message}</p>
    </div>
  );
}

export default Guess;
