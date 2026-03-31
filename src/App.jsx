import React from "react";
import TaskTracker from "./TaskTracker";
import TextInput from "./TextInput";
import Scoreboard from "./Scoreboard";

function App() {
  return (
    <div>
      <TaskTracker />
      <hr />
      <TextInput />
      <hr />
      <Scoreboard />
    </div>
  );
}

export default App;