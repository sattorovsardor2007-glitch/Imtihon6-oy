import React from "react";
import button18888 from "./images/Button18888.svg";
import shapes18888 from "./images/Shapes18888.svg";
function Section1inner8() {
  return (
    <div className="container flex justify-between p-[50px]">
      <div>
        {" "}
        <p className="uppercase">CAREER AT Ether</p>
        <h1 className="font-bold text-[35px]">Social Media Manager</h1> <br />
        <p className="text-gray-400">
          Through True Rich Attended does no end it his mother <br /> since real
          had half every him case in packages.
        </p>{" "}
        <br />
        <img src={button18888} alt="" />
      </div>
      <div className="bg-[#FFE0C7] w-[360px] p-[40px] relative">
        <img
          className="absolute top-[0%] right-[0%]"
          src={shapes18888}
          alt=""
        />
        <p className="text-[24px] font-bold">Job Description</p> <br />
        <p>Remote, India , 4 to 5 Years Of Experience</p>
        <p>Department: Product Engineering</p>
        <p>Full Time 5 Position Available.</p>
      </div>
    </div>
  );
}

export default Section1inner8;
