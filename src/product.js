import { useState, useEffect } from "react";

export default function Products()
 {
  const [data, setData] = useState(null); 
  const [search, setSearch] = useState("");

 useEffect(() => {
  const fetchData = async () => 
    {
    try
     {
      const res = await fetch("https://dummyjson.com/products");
      const result = await res.json();
      setData(result?.products || []);
    } 
    catch
    
     {
      setData([]);
    }
  };
   fetchData();
}, []);


  if (data === null) 
 {
    return <h2 style={{textAlign:"center",color:"red"}}>There is no data....plz wait!</h2>;
  }


  const filtered = data.filter((item) =>item.title.includes(search))// title


  const allColumns = data.length > 0 ? Object.keys(data[0]) : [];  // extract columns

  const thStyle = 
{
  border: "1px solid black",
  padding: "8px",

 };

const tdStyle = 
{
  border: "1px solid black",
  padding: "8px",
};


  return (

    <div style={{ padding: "20px" }}>

      <h2 style={{textAlign:"center",color:"blue"}}>Product Table</h2>

     
      <input
        type="text"
        placeholder="Search by title"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{padding: "5px",marginBottom: "10px", width: "220px", }}/>



      {filtered.length === 0 && <h3>No matching results</h3>}

      
      {filtered.length > 0 &&
       (
        <table
          style={{ width: "100px",marginTop: "10px", }}>
        
          <thead>
            <tr>
              {allColumns.map((col) => 
              (
                <th key={col} style={thStyle}>{col.toUpperCase()}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {filtered.map((row) => (
              <tr key={row.id}>
                {allColumns.map((col) => (
                  <td key={col} style={tdStyle}>
                    {String(row[col])}
                  </td>

                ))}

              </tr>

            ))}

          </tbody>
        </table>
      )}
    </div>
  );
}

