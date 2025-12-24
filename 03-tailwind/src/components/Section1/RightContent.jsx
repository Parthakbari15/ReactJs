import React from "react";
import RightCard from "./RightCard";

const RightContent = () => {
  const cardImages = [
    {
      img: "https://plus.unsplash.com/premium_photo-1661715447770-58777feb86f5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODd8fHByb2Zlc3Npb25hbCUyMHdvcmtpbmclMjB3b21lbnxlbnwwfHwwfHx8MA%3D%3D",
      index: "1",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1675272833807-fb6d8293210c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHdvbWVufGVufDB8fDB8fHww",
      index: "2",
    },
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHdvbWVufGVufDB8fDB8fHww",
      index: "3",
    },
    {
      img: "https://images.unsplash.com/photo-1573496547376-81418527a728?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE0fHx3b3JraW5nJTIwd29tZW58ZW58MHx8MHx8fDA%3D",
      index: "4",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1675272833807-fb6d8293210c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29ya2luZyUyMHdvbWVufGVufDB8fDB8fHww",
      index: "5",
    },
    {
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHdvbWVufGVufDB8fDB8fHww",
      index: "6",
    },
  ];
  return (
    <div className="h-full w-2/3  flex flex-nowrap overflow-x-auto  gap-4">
      {cardImages.map((cardImage) => {
        return <RightCard cardImage={cardImage.img} index={cardImage.index} />;
      })}
    </div>
  );
};

export default RightContent;
