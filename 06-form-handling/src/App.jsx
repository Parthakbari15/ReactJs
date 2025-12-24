import React from "react";
import { useState } from "react";

const App = () => {

  
  const submitFormHandler = (e) => {
    e.preventDefault();
    console.log("Form submitted by", name);
    setName("");
  };

  //Two way binding
  const [name, setName] = React.useState("");
  const bindNameData = (e) => {
    setName(e.target.value);
  };
  return (
    <div>
      <form onSubmit={submitFormHandler}>
        <input
          onChange={(e) => {
            bindNameData(e);
          }}
          value={name}
          type="text"
          placeholder="Enter your name"
        />
        <button>Submit</button>
      </form>
    </div>
  );
};

export default App;
