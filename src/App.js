import React, { useState } from "react";

export default function App() {

  const [disable, setDisable] = useState(true);

  const handleChange = () => {setDisable(!disable);
  };

  if (disable) {
    return (
      <>
        <button onClick={handleChange}>Create</button>
      </>
    );
  } 
  else
  {
    return (
      <>
        <h1>REGISTRATION FORM</h1>
        NAME <input type="text" placeholder="Enter the name" /><br /><br />
        EMAIL <input type="email" placeholder="Enter the email" /><br /><br />
        NUMBER <input type="tel" placeholder="Enter the number" /><br /><br />
        <button onClick={handleChange}>Submit</button>
      </>
    );
  }
}
