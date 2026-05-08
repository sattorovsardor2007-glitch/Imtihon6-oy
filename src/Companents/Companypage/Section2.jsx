import React from "react";
import shape1 from "./images/Shape1.svg";
import line from "./images/Line.svg";

function Section2() {
  return (
    <div className="container flex justify-between">
      <div>
        <img src={shape1} alt="" /> <br />
        <p className="font-[600px] text-[16px]">Our Story 👇</p>
        <h1 className="font-[600px] text-[36px] font-bold">
          From Startups to Titans of <br /> Industry
        </h1>{" "}
        <br />
        <p className="text-[16px] font-[400px]">
          Through True Rich Attended does no end it his mother since <br />{" "}
          favourable real had half every him case in packages enquire <br /> we
          up ecstatic unsatiable saw his giving Remain expense of <br /> gay
          produce excited perceived do an a china mean its so <br /> ye when in
        </p>
      </div>
      <div className="bg-[#FFD3AF91] w-[400px] h-[300px] flex flex-col gap-[20px] justify-center items-center">
        <div className="flex gap-[20px]">
          <div className="w-[138px] h-[98px]">
            <p className="text-[30px] font-[400px] font-bold"> 1560+</p>
            <img src={line} alt="" />
            <p className="font-[300px] text-[16px]">Project Delivered</p>
          </div>
          <div className="w-[138px] h-[98px]">
            {" "}
            <p className="text-[30px] font-[400px] font-bold"> 100+</p>
            <img src={line} alt="" />
            <p className="font-[300px] text-[16px]">Professional</p>
          </div>
        </div>
        <div className="flex gap-[20px]">
          <div className="w-[138px] h-[98px]">
            <p className="text-[30px] font-[400px] font-bold"> 950+</p>
            <img src={line} alt="" />
            <p className="font-[300px] text-[16px]">Happy Client</p>
          </div>
          <div className="w-[138px] h-[98px]">
            <p className="text-[30px] font-[400px] font-bold"> 10 yrs</p>
            <img src={line} alt="" />
            <p className="font-[300px] text-[16px]">Experience</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section2;
