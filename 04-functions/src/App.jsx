import React from "react";

function App() {
  function handleChange(val) {
    console.log(val);
  }
  return (
    <div>
      <input
        onChange={function (val) {
          handleChange(val.target.value);
        }}
        type="text"
        placeholder="Enter your name "
      />
    </div>
  );
}

export default App;
