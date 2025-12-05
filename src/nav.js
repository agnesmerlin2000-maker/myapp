import React, { useState } from "react";
import Count from "./count.js";
import Addremove from "./basic.js";
import FORM from "./form.js";
import TodoList from "./todolist.js";
import Table from "./list.js";

export default function App() {
  const [page, setPage] = useState("basic");

  
  const sidebar = 
  {
    width: "200px",
    backgroundColor: "lightblue",
    padding: "10px",
  };

  const button= 
  {
    display: "inline-block",
    backgroundColor:"yellow",
    width: "100px",
    margin: "5px ",
  };

  const main =
   {
    padding: "20px",
  };

  return (
    <div style={{ display: "flex" }}>

      <aside style={sidebar}>

        <h3>Navigation</h3>

        <button style={button} onClick={() => setPage("basic")}>Basic</button>
        <button style={button} onClick={() => setPage("todo")}>Todo List</button>
        <button style={button} onClick={() => setPage("form")}>Form</button>
        <button style={button} onClick={() => setPage("count")}>Counter</button>
        <button style={button} onClick={() => setPage("list")}>List</button>

      </aside>

      <main style={main}>

        {page === "basic" ? (
          <Addremove/>
        ) : page === "todo" ? (
          <TodoList/>
        ) : page === "form" ? (
          <FORM/>
        ) : page === "count" ? (
          <Count/>
        ) : page === "list" ? (
          <Table/>
        ) : (
            
          <h2>Select a Page</h2>

        )}
      </main>
    </div>
  );
}
