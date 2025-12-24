import React from "react";

const Card = (props) => {
  return (
    <div>
      <a href={props.userData.url} target="_blank">
        <div className="h-52  w-52 overflow-hidden rounded-2xl active:scale-95 hover:scale-112 duration-300">
          <img
            className="h-full w-full object-cover"
            src={props.userData.download_url}
            alt=""
          />
        </div>
        <h1 className="text-lg font-bold mt-2">{props.userData.author}</h1>
      </a>
    </div>
  );
};

export default Card;
