import React from "react";
import { ArrowRight } from "lucide-react";

const RightCardContent = (props) => {
  return (
    <div className="absolute top-0 left-0 h-full w-full  p-8 pb-12  flex flex-col justify-between ">
      <h2 className="bg-white text-black font-semibold w-10 h-10 flex justify-center items-center text-2xl rounded-full">
       { props.index}
      </h2>
      <div>
        <p className="text-white text-xl leading-relaxed pb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus, at
          corrupti aut molestiae aliquid accusamus!
        </p>
        <div className=" mt-4 flex items-center justify-between">
          <button className="bg-yellow-300 px-3 py-2 rounded-full font-medium">
            Satisfied
          </button>
          <button className="bg-yellow-300 px-3 py-2 rounded-full">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default RightCardContent;
