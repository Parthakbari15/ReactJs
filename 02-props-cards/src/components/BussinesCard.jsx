import React from "react";
import { Bookmark } from "lucide-react";
// import { Bookmark } from "lucide-react";

const BussinesCard = (props) => {
  return (
    <div className="bussinessCard">
      <div>
        <div className="top">
        <img src={props.brandLogo} alt="" />
          <button>
            Save <Bookmark size="10" />
          </button>
        </div>
        <div className="center">
          <h3>
            {props.companyName} <span>{props.datePosted}</span>{" "}
          </h3>
          <h2 id="post">{props.post}</h2>
          <div className="tags">
            <h4> {props.tag1}</h4>
            <h4> {props.tag2}</h4>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="pay" >
          <h2>{props.pay}</h2>
          <p>{props.location}</p>
        </div>
        <button className="applyBtn">Apply Now</button>
      </div>
    </div>
  );
};

export default BussinesCard;
