import React from "react";
import { Link } from "react-router-dom";

const TopNavigation = () => {
  return (
    <div>
      <div className="relative  flex justify-center pt-6">
        <div className="w-[90%] bg-white rounded-xl shadow-xl px-6 py-3 flex items-center justify-between">
          <div className="text-2xl font-bold text-sky-600">Aim2Excel</div>

          <div className="flex items-center gap-6 text-sm ">
            <Link
              to="/about"
              className="text-black hover:text-sky-600 hover:font-bold transition-colors duration-200 cursor-pointer relative z-50"
            >
              About Us
            </Link>
            <Link
              to="/terms"
              className="text-black hover:text-sky-600 hover:font-bold transition-colors duration-200 cursor-pointer relative z-50 "
            >
              Terms and Conditions
            </Link>
            <Link
              to="/privacy"
              className="text-black hover:text-sky-600 hover:font-bold transition-colors duration-200 cursor-pointer relative z-50 "
            >
              Privacy Policy
            </Link>
            <select className="text-black hover:text-sky-600 hover:font-bold transition-colors duration-200 cursor-pointer relative z-50">
              <option>English</option>
              <option>Hindi</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopNavigation;
