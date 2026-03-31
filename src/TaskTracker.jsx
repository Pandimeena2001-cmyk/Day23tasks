import React, { useState } from "react";

function TaskTracker() {
  const [isDone, setIsDone] = useState(false);
  console.log("Initial value:", isDone);

  const markAsDone = () => {
    setIsDone(true);
  };

  return (
    <div>
      <h2>Task Tracker</h2>
      <p>{isDone.toString()}</p>
      <button onClick={markAsDone}>Mark as Done</button>
    </div>
  );
}

export default TaskTracker;