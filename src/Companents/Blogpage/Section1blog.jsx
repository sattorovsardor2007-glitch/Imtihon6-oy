import React from "react";
import shapes1b from "./images/Shape1b.svg";
import { NavLink } from "react-router-dom";
import icon from "./images/Icon.svg";
import person from "./images/Person.svg";
import image5b from "./images/Image5b.svg";
import shapesb from "./images/Shapes1b.svg";
import person1 from "./images/Person1.svg";
import person12 from "./images/Person12.svg";
function Section1blog() {
  return (
    <div className="container p-[50px] flex">
      <div>
        <img src={shapes1b} alt="" /> <br />
        <p className="uppercase text-[15px]">TREnding</p>
        <h1 className="font-bold text-[38px]">
          Breaking the code How <br /> did we build our Figma <br /> plugin{" "}
        </h1>{" "}
        <br />
        <p>
          It is a long established fact that a reader will be distracted by the
          readable <br /> content of a page when looking at its layout. The
          Maker is a decentralized. We <br /> aim to attain the.
        </p>{" "}
        <br />
        <div className="flex items-center gap-[10px]">
          {" "}
          <NavLink className="text-[#444CFC]" to="/bloginner">
            Read More
          </NavLink>
          <img src={icon} alt="" />
        </div>{" "}
        <br />
        <div className="flex items-center gap-[18px]">
          <img src={person} alt="" />
          <p className="text-gray-400">Posted on 27th January 2021</p>
        </div>{" "}
        <br />
        <img className="w-[50%]" src={image5b} alt="" />
      </div>
      <div className="bg-[#FFDFC6] w-[450px] h-[610px] p-[30px] relative">
        <img className="absolute right-[0%] top-[0%]" src={shapesb} alt="" />
        <h2 className="font-bold text-[22px]">
          Great design expectations <br /> prejudice in digital products <br />{" "}
          in Next Year
        </h2>{" "}
        <br />
        <img src={person1} alt="" /> <br />
        <h2 className="font-bold text-[22px]">
          Great design expectations <br /> prejudice in digital products <br />{" "}
          in Next Year
        </h2>{" "}
        <br />
        <img src={person12} alt="" /> <br />
        <h2 className="font-bold text-[22px]">
          Great design expectations <br /> prejudice in digital products <br />{" "}
          in Next Year
        </h2>{" "}
        <br />
        <img src={person12} alt="" />
      </div>
    </div>
  );
}

export default Section1blog;
