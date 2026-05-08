import React from "react";
import shape from "./images/Shape.svg";
import shapess from "./images/Shapess.svg";
import image11 from "./images/Image1.1.svg";
import image21 from "./images/Image2.1.svg";
import image32 from "./images/Image3.2.svg";
function Section1() {
  return (
    <div className="container relative p-[100px]">
      <img src={shape} alt="" /> <br />
      <p className="font-[500px] text-[14px] uppercase">Company</p>
      <img className="absolute right-[90px] top-[100px]" src={shapess} alt="" />
      <h1 className="font-[600px] text-[48px] text-[#232536] font-bold">
        Award-winning Company <br /> seen and used by millions <br /> around the
        world.
      </h1>{" "}
      <br />
      <p className="font-[400px] text-[16px]">
        It is a long established fact that a reader will be distracted by the
        readable content of a <br /> page when looking at its layout. The Maker
        is a decentralized.{" "}
      </p>{" "}
      <br />
      <div className="w-[100%] flex justify-between">
        <img className="w-[33%]" src={image11} alt="" />
        <img className="w-[33%]" src={image21} alt="" />
        <img className="w-[33%]" src={image32} alt="" />
      </div>
    </div>
  );
}

export default Section1;
