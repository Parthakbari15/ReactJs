import React from "react";
import { ArrowRight } from "lucide-react";
import RightCardContent from "../Section1/RightCardContent";

const RightCard = (props) => {
  return (
    <div className="h-full w-80 shrink-0 rounded-4xl bg-amber-100 overflow-hidden relative">
      <img
        className="h-full  object-cover"
        src={props.cardImage}
        alt=""
      />
      <RightCardContent index={props.index} />
    </div>
  );
};

export default RightCard;
