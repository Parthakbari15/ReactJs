import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  let navigate = useNavigate();
  const navigateToHome = () => {
    navigate("/");
  };
  return (
    <div className="flex items-center flex-col justify-center">
      <h1>About</h1>
      <button
        className="bg-cyan-600 p-2 rounded-2xl text-xl mt-6 active:scale-75 hover:bg-amber-700 "
        onClick={navigateToHome}
      >
        Return to Home
      </button>
    </div>
  );
};

export default About;
