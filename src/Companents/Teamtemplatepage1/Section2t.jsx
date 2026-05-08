import React from "react";
import image52 from "./images/Image52.svg";
import image53 from "./images/Image53.svg";
function Section2t() {
  return (
    <div className="container p-[50px] bg-[#ECF8F9]">
      <h1 className="font-bold text-[38px]">Blog posts from Javena</h1> <br />
      <div className="flex gap-[20px]">
        <div className="flex">
          <img className="w-[45%]" src={image52} alt="" />
          <div className="bg-white p-[30px] ">
            <p className="text-gray-400">Jan 19, 2021</p>
            <p className="font-bold text-[18px]">
              Today’s best design <br /> trends for digital <br /> products
            </p>
          </div>
        </div>
        <div className="flex">
          <img className="w-[45%]" src={image53} alt="" />
          <div className="bg-white p-[30px] ">
            <p className="text-gray-400">Jan 19, 2021</p>
            <p className="font-bold text-[18px]">
              A practical guide to <br /> building a brand <br /> strategy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section2t;
