import React, { act, useState } from "react";

function Section2inner1() {
  const [active, setActive] = useState("details");
  console.log(active);
  return (
    <div className="container bg-[#ECF8F9] flex flex-col justify-center items-center gap-[40px]">
      <div className="bg-[#ECF8F9] h-[100px] flex justify-center gap-[70px]">
        {" "}
        <button
          onClick={() => setActive("details")}
          className={
            active == "details"
              ? "text-blue-700 font-bold text-[18px] border-b-blue-700 border-b-[3px] border-solid"
              : "font-bold text-[18px]"
          }
        >
          Details
        </button>
        <button
          onClick={() => setActive("requirements")}
          className={
            active == "requirements"
              ? "text-blue-700 font-bold text-[18px] border-b-blue-700 border-b-[3px] border-solid"
              : "font-bold text-[18px]"
          }
        >
          Requirements
        </button>
        <button
          onClick={() => setActive("responsibilities")}
          className={
            active == "responsibilities"
              ? "text-blue-700 font-bold text-[18px] border-b-blue-700 border-b-[3px] border-solid"
              : "font-bold text-[18px]"
          }
        >
          Responsibilities
        </button>
      </div>

      {active == "details" ? (
        <div className="p-[60px]">
          <ul className="list-disc flex flex-col gap-[20px]">
            <li className="text-[14px]">
              Create and edit video content for multi-platform use and
              distribution for social media channels <br /> (Facebook, Youtube,
              Instagram, Snapchat, IGTV, Facebook Stories and Instagram
              Stories).
            </li>
            <li className="text-[14px]">
              Design & Create highly engaging industry-related content in both
              photo, gif & video format
            </li>
            <li className="text-[14px]">
              Publish Posts on various social media channels
            </li>
            <li className="text-[14px]">
              Promote content on social networks and monitor engagement (e.g.
              comments and shares)
            </li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">
              Editing audio and sound design on projects
            </li>
            <li className="text-[14px]">
              Engage in opportunities to develop original content and concepts
              for web and mobile
            </li>
            <li className="text-[14px]">
              Create motion graphics and animations using 2D and 3D applications
              for marketing and promotional usage.
            </li>
            <li className="text-[14px]">
              Manage the day-to-day handling of all social media channels such
              as LinkedIn, Facebook, Twitter, <br /> Pinterest, Instagram,
              Tiktok and YouTube, adapting content to suit different channels
            </li>
          </ul>
        </div>
      ) : active == "requirements" ? (
        <div className="p-[60px]">
          <ul className="list-disc flex flex-col gap-[20px]">
            <li className="text-[14px]">
              Manage the day-to-day handling of all social media channels such
              as LinkedIn, Facebook, Twitter, <br /> Pinterest, Instagram,
              Tiktok and YouTube, adapting content to suit different channels
            </li>
            <li className="text-[14px]">
              Promote content on social networks and monitor engagement (e.g.
              comments and shares)
            </li>
            <li className="text-[14px]">
              Publish Posts on various social media channels
            </li>
            <li className="text-[14px]">
              Design & Create highly engaging industry-related content in both
              photo, gif & video format
            </li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">
              Editing audio and sound design on projects
            </li>
            <li className="text-[14px]">
              Engage in opportunities to develop original content and concepts
              for web and mobile
            </li>
            <li className="text-[14px]">
              Create motion graphics and animations using 2D and 3D applications
              for marketing and promotional usage.
            </li>
            <li className="text-[14px]">
              Create and edit video content for multi-platform use and
              distribution for social media channels <br /> (Facebook, Youtube,
              Instagram, Snapchat, IGTV, Facebook Stories and Instagram
              Stories).
            </li>
          </ul>
        </div>
      ) : (
        <div className="p-[60px]">
          <ul className="list-disc flex flex-col gap-[20px]">
            <li className="text-[14px]">
              Design & Create highly engaging industry-related content in both
              photo, gif & video format
            </li>
            <li className="text-[14px]">
              Promote content on social networks and monitor engagement (e.g.
              comments and shares)
            </li>
            <li className="text-[14px]">
              Engage in opportunities to develop original content and concepts
              for web and mobile
            </li>
            <li className="text-[14px]">
              Manage the day-to-day handling of all social media channels such
              as LinkedIn, Facebook, Twitter, <br /> Pinterest, Instagram,
              Tiktok and YouTube, adapting content to suit different channels
            </li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">Research industry-related topics</li>
            <li className="text-[14px]">
              Create and edit video content for multi-platform use and
              distribution for social media channels <br /> (Facebook, Youtube,
              Instagram, Snapchat, IGTV, Facebook Stories and Instagram
              Stories).
            </li>
            <li className="text-[14px]">
              Publish Posts on various social media channels
            </li>
            <li className="text-[14px]">
              Create motion graphics and animations using 2D and 3D applications
              for marketing and promotional usage.
            </li>
            <li className="text-[14px]">
              Editing audio and sound design on projects
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Section2inner1;
