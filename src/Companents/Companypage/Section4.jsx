import React from "react";
import shape1 from "./images/Shape1.svg";
import group1749 from "./images/Group1749.svg";
import group1755 from "./images/Group1755.svg";
import group1855 from "./images/Group1855.svg";
import group1748 from "./images/Group1748.svg";
function Section4() {
  return (
    <div className="container relative flex justify-between p-[100px] bg-[#ECF8F9]">
      <div>
        <p className="font-[200px] text-[10px] uppercase">Our expertise</p>
        <h1 className="font-[300px] text-[35px] font-bold">
          We want to get local <br /> identification in every <br /> corner of
          the world in this <br /> era of global citizenship
        </h1>{" "}
        <br />
        <p className="text-[#5D5F6D]">
          Through True Rich Attended does no end it his mother <br /> since real
          had half every him case in packages enquire <br /> we up ecstatic
          unsatiable saw his giving Remain <br /> expense you position
          concluded.{" "}
        </p>
      </div>
      <div className="flex flex-col gap-[10px]">
        <div className="flex gap-[10px] w-[415px] h-[140px] p-[20px] bg-[#FFFFFF]">
          <img className="absolute top-[13%] left-[51%] " src={shape1} alt="" />
          <img
            className="w-[10%] relative top-[-30%] "
            src={group1749}
            alt=""
          />
          <div>
            <p className="font-[600px] font-bold text-[16px]">
              On Time Delivery
            </p>
            <p>
              Through True Rich Attended does <br /> no end it his mother since
              real <br /> had half every him.
            </p>
          </div>
        </div>
        <div className="flex gap-[10px] w-[415px] h-[140px] p-[20px] bg-[#FFFFFF]">
          <img className="w-[10%] relative top-[-30%]" src={group1755} alt="" />
          <div>
            <p className="font-[600px] font-bold text-[16px]">Best Quality</p>
            <p>
              Through True Rich Attended does no end it <br /> his mother since
              real had half every him.
            </p>
          </div>
        </div>
        <div className="flex gap-[10px] w-[415px] h-[140px] p-[20px] bg-[#FFFFFF]">
          {" "}
          <img className="w-[10%] relative top-[-30%]" src={group1855} alt="" />
          <div>
            <p className="font-[600px] font-bold text-[16px]">Support Assist</p>
            <p>
              Through True Rich Attended does no end it <br /> his mother since
              real had half every him.
            </p>
          </div>
          <img
            className="absolute w-[41%] bottom-[15%] right-[8%]"
            src={group1748}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default Section4;
