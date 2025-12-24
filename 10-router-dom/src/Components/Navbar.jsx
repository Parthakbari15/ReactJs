import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-cyan-700 text-white flex justify-between items-center px-6 py-3">
      <h2 className="font-bold text-lg">Aim2Excel</h2>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/products">Products</Link>
      </div>
    </div>
  );
};

export default Navbar;
