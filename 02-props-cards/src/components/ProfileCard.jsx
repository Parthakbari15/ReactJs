import React from "react";

const ProfileCard = (props) => {
  return (
    <div className="card">
      <img src={props.userProfile} alt="" />
      <h1>{props.userName}</h1>
      <p>{props.desc}</p>
      <button>View Profile</button>
    </div>
  );
};

export default ProfileCard;
