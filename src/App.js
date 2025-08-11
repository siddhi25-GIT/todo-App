import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";

function App() {
  const [toDo, setToDo] = useState([]);
  const [input, setInput] = useState("");
  const [complete, setComplete] = useState([]);

  const handleClick = (e) => {
    setToDo([...toDo, { text: input, completed: false }]);
    setInput("");
    e.preventDefault();
  };
  const handleInput = (e) => {
    setInput(e.target.value);
  };
  const handleChecked = (val) => {
    setComplete([...complete, val.text]);
    setToDo(toDo.filter((item) => item !== val));
  };

  return (
    <>
      <form>
        <input type='text' value={input} onChange={handleInput} />
        <button onClick={handleClick}>Add ToDo</button>

        <ul>
          <em>Your ToDo List</em>
          {toDo.map((val) => {
            return (
              <>
                <li>
                  <input
                    type='checkbox'
                    checked={val.completed}
                    onChange={() => handleChecked(val)}
                  />
                  {val.text}
                </li>
              </>
            );
          })}
        </ul>
        <ul>
          <em>Completed</em>
          {complete.map((item) => {
            return (
              <>
                <li>{item}</li>
              </>
            );
          })}
        </ul>
      </form>
    </>
  );
}

export default App;
