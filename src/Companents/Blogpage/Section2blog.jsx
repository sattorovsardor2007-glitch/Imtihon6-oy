import React from "react";
import image5bb from "./images/Image5bb.svg";
import image51 from "./images/Image51.svg";
import image54 from "./images/Image54.svg";
import image55 from "./images/Image55.svg";
import person1 from "./images/Person1.svg";
function Section2blog() {
  return (
    <div className="container flex flex-col gap-[20px]">
      <h1 className="font-bold text-[34px]">Read Recent Post</h1>
      <br />
      <div className="flex gap-[20px]">
        <div className="flex">
          <img className="w-[44%]" src={image5bb} alt="" />
          <div className="bg-[#F9F9FF] p-[20px] w-[230px]">
            <p>
              Today’s best design <br /> trends for digital <br /> products
            </p>{" "}
            <br />
            <img className="w-[60%]" src={person1} alt="" />
          </div>
        </div>
        <div className="flex">
          <img className="w-[44%]" src={image51} alt="" />
          <div className="bg-[#F9F9FF] p-[20px] w-[230px]">
            <p>
              Today’s best design <br /> trends for digital <br /> products
            </p>{" "}
            <br />
            <img className="w-[60%]" src={person1} alt="" />
          </div>
        </div>
      </div>
      <div className="flex gap-[20px]">
        <div className="flex">
          <img className="w-[44%]" src={image54} alt="" />
          <div className="bg-[#F9F9FF] p-[20px] w-[230px]">
            <p>
              Today’s best design <br /> trends for digital <br /> products
            </p>{" "}
            <br />
            <img className="w-[60%]" src={person1} alt="" />
          </div>
        </div>
        <div className="flex">
          <img className="w-[44%]" src={image55} alt="" />
          <div className="bg-[#F9F9FF] p-[20px] w-[230px]">
            <p>
              Today’s best design <br /> trends for digital <br /> products
            </p>{" "}
            <br />
            <img className="w-[60%]" src={person1} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section2blog;
