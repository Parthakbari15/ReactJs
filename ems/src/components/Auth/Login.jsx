import React from "react";
import LeftImage from "/Users/parthakbari/React JS/ems/src/assets/leftSide.svg";
import RightImage from "/Users/parthakbari/React JS/ems/src/assets/rightSide.svg";

import TopNavigation from "./TopNavigation";
import LoginCenterCard from "./LoginCenterCard";

const Login = () => {
  return (
    <div className=" h-screen  ">
      {/* Split Background */}
      <div className="absolute inset-0 flex pointer-events-none">
        <div className="w-1/2 bg-white" />
        <div className="w-1/2 bg-sky-500" />
      </div>

      {/* Top Navigation */}
      <TopNavigation />

      {/* Login Card */}
      <LoginCenterCard/>

      {/* Left SVG */}
      <img
        src={LeftImage}
        alt="Left Illustration"
        className="absolute bottom-0 left-12 h-[50%] "
      />

      {/* Right SVG */}
      <img
        src={RightImage}
        alt="Right Illustration"
        className="absolute bottom-0 right-0 h-[97%] "
      />
    </div>
  );
};

export default Login;
