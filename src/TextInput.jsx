import React, { useState } from "react";
import TitleDisplay from "./TitleDisplay";

function TextInput() {
  const [inputText, setInputText] = useState("");

  function handleChange(e) {
    setInputText(e.target.value);
  }

  return (
    <div>
      <h2>Text Input</h2>
      <input type="text" onChange={handleChange} />
      <h2>{inputText}</h2>

      <TitleDisplay baseText="You typed: " inputText={inputText} />
    </div>
  );
}

export default TextInput;