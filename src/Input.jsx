import { useState } from "react";

function Input(props) {
  const [userInput, setUserInput] = useState("");
  function updateInput(event) {
    const newValue = event.target.value;
    setUserInput(newValue);
  }
  return (
    <div>
      <input onChange={updateInput} type="text" value={userInput} />
      <button
        onClick={() => {
          props.add(userInput);
          setUserInput("");
        }}
      >
        Add
      </button>
    </div>
  );
}
export default Input;
