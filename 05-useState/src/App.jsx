import React from "react";
import { useState } from "react";

const App = () => {
  const [num, setNum] = useState(0);
  const [user, setUser] = useState({ name: "Parth", age: 24 });

  function increaseNum() {
    setNum(num + 1);
  }

  function decreaseNum() {
    setNum(num - 1);
  }
  function changeUserDetails() {
    const newUser = { ...user };
    newUser.age = 25;
    newUser.name = "Milan";
    if (user.name === "Milan") {
      newUser.name = "Parth";
      newUser.age = 24;
    }
    setUser(newUser);
  }
  return (
    <div className="parent">
      <h1>
        Value: <span>{num}</span>
      </h1>
      <div className="buttonContainer">
        <button onClick={increaseNum}>Increase</button>
        <button onClick={decreaseNum}>Decrease</button>
      </div>{" "}
      <h1>
        Username: <span>{user.name}</span> <br />
        Age: <span>{user.age}</span>
      </h1>
      <div className="buttonContainer">
        <button onClick={changeUserDetails}>Change User</button>
      </div>
    </div>
  );
};

export default App;
