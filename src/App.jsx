import { useState } from "react";
import ToDoItem from "./ToDoItem";
import Input from "./Input";

function App() {
  const [items, setItems] = useState([]);

  function addInput(userInput) {
    setItems((preValue) => {
      return [...preValue, userInput];
    });
  }
  function deleteItem(id) {
    setItems((preValue) => {
      return preValue.filter((item, index) => {
        return index !== id;
      });
    });
  }

  return (
    <div className="main">
      <h1>To-Do App</h1>
      <Input add={addInput} />
      <ul>
        {items.map((item, index) => (
          <ToDoItem key={index} id={index} list={item} isChecked={deleteItem} />
        ))}
      </ul>
    </div>
  );
}

export default App;
