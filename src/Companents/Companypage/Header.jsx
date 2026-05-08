import React from "react";
import logo5 from "./images/Logo5.svg";
import { NavLink } from "react-router-dom";
function Header() {
  return (
    <div className="h-[100px] border-[1px] bg-[#232536] border-solid ">
      <div className="container flex justify-between p-[30px]">
        <img src={logo5} alt="" />
        <nav className="flex gap-[20px]">
          <NavLink className="text-[#FFFFFF] font-[500px] text-[16px]" to="/">
            Company
          </NavLink>
          <NavLink
            className="text-[#FFFFFF] font-[500px] text-[16px]"
            to="/career"
          >
            Career
          </NavLink>
          <NavLink
            className="text-[#FFFFFF] font-[500px] text-[16px]"
            to="/blog"
          >
            Blog
          </NavLink>
          <a className="text-[#FFFFFF] font-[500px] text-[16px]" href="">
            Contact us
          </a>
          <a className="text-[#FFFFFF] font-[500px] text-[16px]" href="">
            Clone project
          </a>
        </nav>
      </div>
    </div>
  );
}

export default Header;
