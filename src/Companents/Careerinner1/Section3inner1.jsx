import React from "react";
import checkmark from "./images/Checkmark.svg";
import button1888 from "./images/Button1888.svg";
function Section3inner1() {
  return (
    <div className="container flex flex-col gap-[20px] p-[50px]">
      <h1 className="font-bold text-[36px]">Apply Now</h1>
      <div className="flex gap-[20px]">
        <div className="w-[395px] h-[80px] p-[20px] bg-[#F9F9FF]">
          {" "}
          <p className="text-[18px]">First Name</p>
        </div>
        <div className="w-[395px] h-[80px] p-[20px] bg-[#F9F9FF]">
          {" "}
          <p className="text-[18px]">Last Name</p>
        </div>
      </div>
      <div className="flex gap-[20px]">
        {" "}
        <div className="w-[395px] h-[80px] p-[20px] bg-[#F9F9FF]">
          {" "}
          <p className="text-[18px]">Email Id</p>
        </div>
        <div className="w-[395px] h-[80px] p-[20px] bg-[#F9F9FF]">
          {" "}
          <p className="text-[18px]">Mobile No</p>
        </div>
      </div>
      <div className="bg-[#D2DAED2B] h-[225px] p-[40px]">
        <p className="text-[18px]">
          Why do you thing you are good fit for Ether?
        </p>
      </div>
      <div className="flex gap-[20px]">
        <img src={checkmark} alt="" />
        <p>
          I agree to accept the privacy policy, We will add your contact details
          provided in this form to our system <br /> for contacting you
          regarding your request.
        </p>
      </div>
      <img className="w-[30%]" src={button1888} alt="" />
    </div>
  );
}

export default Section3inner1;
