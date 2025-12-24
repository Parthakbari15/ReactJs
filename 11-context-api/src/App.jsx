import React, { useContext } from "react";
import Navbar from "./components/Navbar";
import { ThemeDataContext } from "./contexts/ThemeContext";

const App = () => {
  const [theme, setTheme] = useContext(ThemeDataContext);
  return (
    <div
      className={`${
        theme == "Light" ? "bg-black" : "bg-white"
      }  h-screen w-screen`}
    >
      <Navbar />
    </div>
  );
};

export default App;
