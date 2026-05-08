import React from "react";
import team1 from "./images/Team 1.svg";
import { Link } from "react-router-dom";
import team2 from "./images/Team 2.svg";
import team3 from "./images/Team 3.svg";
import team4 from "./images/Team 4.svg";
import team5 from "./images/Team 5.svg";
import team6 from "./images/Team 6.svg";
import team7 from "./images/Team 7.svg";
import team8 from "./images/Team 8.svg";
import shapesp from "./images/Shapesp.svg";
import shapes1 from "./images/Shapes1.svg";

function Section6() {
  return (
    <div className="container">
      <p className="uppercase text-[14px]">MEET OUR TEAM</p>
      <h1 className="text-[48px] font-bold">
        Teamwork is the only <br />
        way we work{" "}
      </h1>{" "}
      <br />
      <p className="text-[16px] text-gray-400">
        Through True Rich Attended does no end it his mother since <br /> real
        had half every him case in packages enquire we up <br /> ecstatic
        unsatiable.
      </p>{" "}
      <br />
      <div>
        <div className="flex">
          <Link to="/teamtemplate1">
            <img src={team1} alt="" />
          </Link>
          <Link to="/teamtemplate2">
            <img src={team2} alt="" />
          </Link>
          <Link to="/teamtemplate3">
            <img src={team3} alt="" />
          </Link>
          <Link to="/teamtemplate4">
            <img src={team4} alt="" />
          </Link>
        </div>
        <div className="flex">
          {" "}
          <Link to="/teamtemplate5">
            <img src={team5} alt="" />
          </Link>
          <Link to="/teamtemplate6">
            <img src={team6} alt="" />
          </Link>
          <Link to="/teamtemplate7">
            <img src={team7} alt="" />
          </Link>
          <Link to="/teamtemplate8">
            <img src={team8} alt="" />
          </Link>
        </div>
      </div>
      <div className="w-full h-[233px] bg-[#666DFF] relative">
        <img className="w-[8%] " src={shapesp} alt="" />
        <img
          className="h-[97%] w-[2%] absolute top-[1%] right-[0%]"
          src={shapes1}
          alt=""
        />
        <div className="flex p-[30px] gap-[30px]">
          {" "}
          <h1 className="text-[32px] font-bold text-[#FFFFFF]">
            Subscribe our News Letter <br /> to get Latest Updates.
          </h1>
          <div className="w-[300px] h-[54px] bg-white p-[15px]">
            <p className="text-[16px] text-gray-400">Paresh@Pixeto.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section6;
