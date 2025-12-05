
import React, { useState } from "react";

export default function FORM() {

  const [disable, setDisable] = useState(true);

  

  const enable = () => {setDisable(false)}
  const disableform = () => {setDisable(true)}


  if (disable)
    {
      return (<><button onClick={enable}> Create </button></>);

    } 
    
    else
    
    {
      return (
      
    <>
      <h1>REGISTRATION FORM</h1>

    NAME <input type="text" placeholder="Enter the name"/><br></br><br></br>
    EMAIL <input type="email" placeholder="Enter the email"/><br></br><br></br>
    NUMBER <input type="tel" placeholder="Enter the number" />
    <button onClick={disableform}>Submit</button>
      

    </>
      );
}
}
