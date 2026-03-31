import React, { useState } from "react";

function Scoreboard() {
  const [score, setScore] = useState(0);

  return (
    <div>
      <h2>Scoreboard</h2>
      <h3>Score: {score}</h3>
      <button onClick={() => setScore(0)}>Reset Score</button>
    </div>
  );
}

export default Scoreboard;