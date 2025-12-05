import { useState } from "react";

export default function List() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {
    if (task.trim() === "") return;


    const duplicate = list.find(
      (item, i) => item.text === task && i !== editIndex
    );

    if (duplicate) {
      alert("Task already exists!");
      return;
    }

      const duplicate1 = list.find(
      (item, i) => item.text === task && i !== list
    );

    if (duplicate1) {
      alert("Task already exists!");
      return;
    }



    
    if (editIndex === null) {
      setList([...list, { text: task }]);
    } 
    
    else {
      const updated = [...list];
      updated[editIndex].text = task;
      setList(updated);
      setEditIndex(null);  
    }

    setTask(""); 
  };



  const editTask = (index) => {
    setTask(list[index].text);
    setEditIndex(index);
  };



  
  const removeTask = (index) => {
    setList(list.filter((_, i) => i !== index));
  };







  return (
    <div>
      <h2 style={{ textAlign: "center", color: "blue" }}> To-Do List </h2>

      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleSubmit}>
        {editIndex === null ? "ADD" : "UPDATE"}
      </button>

      <ol>
        {list.map((item, index) => (
          <li key={index}>
            {item.text}
            <button onClick={() => removeTask(index)}>REMOVE</button>
            <button onClick={() => editTask(index)}>EDIT</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
