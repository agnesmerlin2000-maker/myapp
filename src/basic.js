import { useState } from "react";

export default function Addremove() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  
  const addTask = () => {
    if (task.trim() === "") return;
    setList([...list, task]);
    setTask("");
  };


  const removeTask = (index) => {
    const updated = list.filter((_, i) => i !== index);
    setList(updated);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>To-Do List</h2>

    
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>ADD</button>

      <ol>
        {list.map((item, index) => (<li key={index}>{item}{" "}
           <button onClick={() => removeTask(index)}> REMOVE </button>
          </li>
        ))}
      </ol>
    </div>
  );
}