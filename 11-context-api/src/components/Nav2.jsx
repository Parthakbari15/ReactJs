import React from "react";
import ThemeButton from "../components/ThemeButton";

const Nav2 = () => {
  return (
    <div className="flex gap-4 text-white">
      <h4>Home</h4>
      <h4>About</h4>
      <h4>Contact</h4>
      <h4>Services</h4>
      <ThemeButton/>
    </div>
  );
};

export default Nav2;
