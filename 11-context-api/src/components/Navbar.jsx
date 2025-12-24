import React, { useContext } from "react";
import Nav2 from "./Nav2";

const Navbar = () => {
  return (
    <div className="flex justify-between items-center bg-cyan-800 py-2 px-10">
      <h2 className="text-white">Aim2Excel</h2>
      <Nav2 />
    </div>
  );
};

export default Navbar;
