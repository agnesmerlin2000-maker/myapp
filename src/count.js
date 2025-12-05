import React from "react";
import { useState } from "react";

export default function Count()
{
    const[ count,setcount]=useState(0);
    const increment=()=>setcount(count+1);
    const decrement=()=>setcount(count-1);
    const reset=()=>setcount(0);
    

    return(
    <>
        <h1 style={{textAlign:"center"}}> COUNTER APP </h1>

        <h1>{count}</h1>

    <button style={{color:"red" }} onClick={increment} >Increment</button>
    <button style={{marginLeft:"50px" , color:"blue"}} onClick={decrement} >Decrement</button>
    <button style={ { marginLeft:"50px",color:"green"}}onClick={reset} >Reset</button>
    
    </>

    )
}