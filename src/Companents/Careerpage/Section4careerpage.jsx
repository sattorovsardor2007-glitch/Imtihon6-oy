import React from "react";
import shapes1455 from "./images/Shapes1455.svg";
import shapes1333 from "./images/Shapes1333.svg";
function Section4careerpage() {
  return (
    <div className="container p-[50px]">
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
      <div className="w-full h-[233px] bg-[#666DFF] relative">
        <img className="w-[8%] " src={shapes1455} alt="" />
        <img
          className="h-[97%] w-[2%] absolute top-[1%] right-[0%]"
          src={shapes1333}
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

export default Section4careerpage;
