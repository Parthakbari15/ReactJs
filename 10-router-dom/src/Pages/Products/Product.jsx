import React from "react";
import { Link, Outlet } from "react-router-dom";

const Product = () => {
  return (
    <div>
      <div className="flex gap-10 py-4 ">
        <Link
          className="text-xl  font-semibold bg-white m-10 text-cyan-700 p-2 rounded-xl border-cyan-700 border-2"
          to="/products/men"
        >
          Men
        </Link>
        <Link
          className="text-xl  font-semibold bg-white m-10 text-cyan-700 p-2 rounded-xl border-cyan-700 border-2"
          to="/products/women"
        >
          Women
        </Link>
      </div>
      <Outlet />
    </div>
  );
};

export default Product;
