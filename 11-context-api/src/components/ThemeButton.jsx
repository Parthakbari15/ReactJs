import React, { useContext } from "react";
import { ThemeDataContext } from "../contexts/ThemeContext";

const ThemeButton = () => {
  const [theme, setTheme] = useContext(ThemeDataContext);
  return (
    <div>
      <button
        onClick={() => {
          theme == "Dark" ? setTheme("Light") : setTheme("Dark");
        }}
      >
        {theme}
      </button>
    </div>
  );
};

export default ThemeButton;
