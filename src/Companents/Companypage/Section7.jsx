import React from "react";
import shapes111 from "./images/Shapes111.svg";
import { NavLink } from "react-router-dom";

function Section7() {
  return (
    <div className="container">
      <img src={shapes111} alt="" />
      <div className="flex justify-between">
        <div>
          <h1 className="text-[38px] font-bold">
            Let's make <br /> something special
          </h1>
          <p className="font-bold text-[22px]">Let's talk! 🤙 </p> <br />
          <p>
            020 7993 2905 <br /> hi@finsweet.com
          </p>{" "}
          <br />
          <p>
            DLF Cybercity, Bhubaneswar, <br />
            India, &52050
          </p>
        </div>
        <div className="flex gap-[30px]">
          <div className="flex flex-col gap-[10px]">
            <a className="font-bold" href="">
              Home
            </a>
            <a className="font-bold" href="">
              Service
            </a>
            <NavLink className="font-bold" to="/">
              Company
            </NavLink>
            <NavLink className="font-bold" to="/career">
              Career
            </NavLink>
            <a className="font-bold" href="">
              News
            </a>
          </div>
          <div className="flex flex-col gap-[10px]">
            <a className="font-bold" href="">
              Service
            </a>
            <a href="">Technical support</a>
            <a href="">Testing</a>
            <a href="">Development</a>
            <a href="">AWS/Azure </a>
            <a href="">Consulting </a>
            <a href="">Information Technology </a>
          </div>
          <div className="flex flex-col gap-[10px]">
            {" "}
            <a className="font-bold" href="">
              Resourses{" "}
            </a>
            <a href="">About Us </a>
            <a href="">Testimonial </a>
            <NavLink to="/privacypolicy">Privacy Policy</NavLink>
            <a href="">Terms of use </a>
            <NavLink to="/blog">Blog</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Section7;
