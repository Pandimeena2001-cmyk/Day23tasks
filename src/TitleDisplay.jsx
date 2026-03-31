import React from "react";

function TitleDisplay({ baseText, inputText }) {
  return <h1>{baseText + inputText}</h1>;
}

export default TitleDisplay;