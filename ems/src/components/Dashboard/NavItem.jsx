import React from "react";

const NavItem = ({ label, active, onClick }) => {
  return (
    <div
      onClick={onClick}   
      className={`px-4 py-2 rounded-lg cursor-pointer transition ${
        active
          ? "bg-white text-sky-600 font-medium shadow-sm"
          : "text-white hover:bg-sky-500"
      }`}
    >
      {label}
    </div>
  );
};

export default NavItem;
