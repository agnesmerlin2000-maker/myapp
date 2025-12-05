import React, { useEffect, useState } from "react";

export default function ApiConsoleDemo() {
    const [data, setData] = useState(0);
    useEffect(() => {
        const result = fetch("https://dummyjson.com/products");
        console.log(result); 
    },);
    return (
    <>
    <h2>Check the console!</h2>
    <button onClick={() => setData(data+1)}>button</button>
    </>
    );

}