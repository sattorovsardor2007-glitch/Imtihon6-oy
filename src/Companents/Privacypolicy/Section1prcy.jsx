import React from "react";
import shapes1p from "./images/Shape1p.svg";
import shape2p from "./images/Shape2p.svg";
function Section1prcy() {
  return (
    <div className="container relative p-[50px]">
      <img src={shapes1p} alt="" />
      <img className="absolute top-[22%] right-[0%]" src={shape2p} alt="" />
      <br />
      <h1 className="font-bold text-[42px]">Privacy Policy</h1>
      <p className="text-gray-400">Last Updated on 27th January 2021</p>
    </div>
  );
}

export default Section1prcy;
