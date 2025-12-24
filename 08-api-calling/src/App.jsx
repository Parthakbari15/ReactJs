import React from "react";
import { useState } from "react";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);
  //Simple way
  const fetchData = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    setUsers(data);
    console.log(data);
  };

  //Using Axios
  const fetchDataAxios = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/albums"
    );
    setUsers(response.data);
  };
  return (
    <div>
      <button onClick={fetchDataAxios}>Get Data</button>
      <div>
        {users.map((user) => {
          return (
            <div
              key={user.id}
              style={{
                border: "1px solid black",
                margin: "10px",
                padding: "10px",
                color: "white",
                backgroundColor: "yellowgreen",
                borderRadius: "8px",
              }}
            >
              <h2>{user.title}</h2>
        
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
