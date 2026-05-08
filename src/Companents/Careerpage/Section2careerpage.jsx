import React from "react";
import { NavLink } from "react-router-dom";

function Section2careerpage() {
  return (
    <div className="container p-[50px] flex flex-col gap-[10px] bg-[#ECF8F9]">
      <div className="flex gap-[10px]">
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Full Stack Developer</p> <br />
          <p className="text-gray-400">Bengaluru · Full Time </p>
          <p className="text-gray-400">$10K - $18K · No equity</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/fullstack">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Testing Engineer</p> <br />
          <p className="text-gray-400">Remote · Full Time</p>
          <p className="text-gray-400">$08K - $10K · No equity</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/testing">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Hr Manager</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/hrmanager">
            Apply Now
          </NavLink>
        </div>
      </div>
      <div className="flex gap-[10px]">
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Product Designer</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/productdesigner">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Wordpress Developer</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/wordpressdeveloper">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Jr. QA Tester</p> <br />
          <p className="text-gray-400">California, USA . Full Time</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/jrqatester">
            Apply Now
          </NavLink>
        </div>
      </div>
      <div className="flex gap-[10px]">
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Sr. UX Designer</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/srdesigner">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Social Media Manager</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/socialmediamanager">
            Apply Now
          </NavLink>
        </div>
        <div className="h-[200px] w-[354px] p-[30px] bg-[#FFFFFF]">
          <p className="font-bold">Golang Developer</p> <br />
          <p className="text-gray-400">Mumbai . Fultime</p>
          <p className="text-gray-400">$08K - $10K · 4 to 5 Yrs Exp</p>
          <br />
          <NavLink className="text-[#5D5FEF]" to="/golangdeveloper">
            Apply Now
          </NavLink>
        </div>
      </div>
    </div>
  );
}

export default Section2careerpage;
