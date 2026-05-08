import React from "react";
import button1555 from "./images/Button1555.svg";
import shapes1555 from "./images/Shapes1555.svg";
function Section1inner5() {
  return (
    <div className="container flex justify-between p-[50px]">
      <div>
        {" "}
        <p className="uppercase">CAREER AT Ether</p>
        <h1 className="font-bold text-[35px]">Wordpress Developer</h1> <br />
        <p className="text-gray-400">
          Through True Rich Attended does no end it his mother <br /> since real
          had half every him case in packages.
        </p>{" "}
        <br />
        <img src={button1555} alt="" />
      </div>
      <div className="bg-[#FFE0C7] w-[360px] p-[40px] relative">
        <img className="absolute top-[0%] right-[0%]" src={shapes1555} alt="" />
        <p className="text-[24px] font-bold">Job Description</p> <br />
        <p>Remote, India , 4 to 5 Years Of Experience</p>
        <p>Department: Product Engineering</p>
        <p>Full Time 5 Position Available.</p>
      </div>
    </div>
  );
}

export default Section1inner5;
