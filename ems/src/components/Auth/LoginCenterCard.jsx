import React from "react";
import PasswordInput from "./PasswordInput";
import { useNavigate } from "react-router-dom";
const LoginCenterCard = () => {
  const navigate = useNavigate();
  return (
    <div>
      <div className="absolute inset-0 flex items-center justify-center z-30">
        <div className="bg-white w-105 rounded-2xl shadow-xl p-8">
          <h2 className="text-3xl font-semibold mb-6">Login</h2>

          <div className="mb-4">
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="company@example.com"
              className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-400 outline-none"
            />
          </div>

          <div className="mb-2">
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Password
            </label>
            <PasswordInput />
          </div>

          <div className="text-right mb-6">
            <a className="text-sm text-sky-500 hover:underline cursor-pointer">
              Forgot Password?
            </a>
          </div>

          <button
            onClick={() => {
              navigate("/adminDashboard");
            }}
            className="w-full bg-sky-500 text-white py-3 rounded-lg font-medium hover:bg-sky-600 transition active:scale-90"
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginCenterCard;
