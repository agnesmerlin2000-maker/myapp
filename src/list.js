import { useState } from "react";

export default function Table() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [list, setList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = () => {
    if (name.trim() === "" || age.trim() === "") return;

const duplicate = list.find(
  (item, i) => item.name === name && i !== editIndex
);


    if (duplicate) {
      alert("Record already exists!");
      return;
    }

    if (editIndex === null) {
      setList([...list, { name, age }]);
      
    } 
    else
     {
      const updated = [...list];
      updated[editIndex] = { name, age };
      setList(updated);
      setEditIndex(null);
    }

    setName("");
    setAge("");
  };

  const editItem = (index) => {
    setName(list[index].name);
    setAge(list[index].age);
    setEditIndex(index);
  };

  const removeItem = (index) => {
    setList(list.filter((_, i) => i !== index));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{textAlign:"center",color:"blue"}}> FORM WITH TABLE </h2>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <input
        value={age}
        onChange={(e) => setAge(e.target.value)}
        placeholder="Enter Age"
        style={{ marginLeft: "10px" }}
      />

      <button onClick={handleSubmit} style={{ marginLeft: "10px" }}>
        {editIndex === null ? "ADD" : "UPDATE"}
      </button>

      <br /><br />

      <table
        style={{width: "60px",border: "1px solid black" }}
      >
        <thead>
          <tr>
            <th
              style={{ border: "1px solid black",padding: "10px",}}>
            Name
            </th>
            <th
              style={{border: "1px solid black",padding: "10px",}}>
            Age
            </th>
            <th
              style={{ border: "1px solid black",padding: "10px",}}>
            Actions
            </th>
          </tr>
        </thead>

        <tbody>

          {list.map((item, index) => (<tr key={index}>
              <td style={{border: "1px solid black",padding: "10px",}} >{item.name} </td>

              <td style={{ border: "1px solid black",padding: "10px",}}> {item.age}</td>

               <td style={{ border: "1px solid black", padding: "10px",}}>

                <button onClick={() => editItem(index)} style={{textAlign:"left", color:"dark green"}}>EDIT</button> <br></br><br></br>
             
                <button onClick={() => removeItem(index)} style={{textAlign:"left", color:"red"}}>REMOVE</button>
             
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
