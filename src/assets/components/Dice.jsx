import React, { useState } from "react";
import "./Dice.css";

function Dice() {
  const [dice, setDice] = useState(1);

  const rollDice = () => {
    const randomNumber = Math.floor(Math.random() * 6) + 1;
    setDice(randomNumber);
  };

  return (
    <div className="dice-container">
      <h1>Dice Roll Game</h1>
      <p>You rolled: {dice}</p>
      <button onClick={rollDice}>Roll Dice 🎲</button>
    </div>
  );
}

export default Dice;
