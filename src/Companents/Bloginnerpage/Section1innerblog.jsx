import React from "react";
import shape1i from "./images/Shape1i.svg";
import shapes1i1 from "./images/Shapes1i1.svg";
import perso1 from "./images/Perso1.svg";
import image533 from "./images/Image533.svg";
function Section1innerblog() {
  return (
    <div className="container relative p-[50px]">
      <img src={shape1i} alt="" />
      <img
        className="absolute right-[0%] top-[8%]"
        src={shapes1i1}
        alt=""
      />{" "}
      <br />
      <p className="uppercase text-[15px]">TREnding</p>
      <h1 className="font-bold text-[38px]">
        Breaking the code How did we <br /> build our Figma plugin{" "}
      </h1>{" "}
      <br />
      <p>
        It is a long established fact that a reader will be distracted by the
        readable <br /> content of a page when looking at its layout. The Maker
        is a decentralized. We <br /> aim to attain the.
      </p>{" "}
      <br />
      <div className="flex items-center gap-[18px]">
        <img src={perso1} alt="" />
        <p className="text-gray-400">Posted on 27th January 2021</p>
      </div>{" "}
      <br />
      <img src={image533} alt="" />
    </div>
  );
}

export default Section1innerblog;
