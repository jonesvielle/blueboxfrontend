"use client";

import React, { useState } from "react";
import TextInput from "./TextInput";
import { IoHomeSharp, IoSettings } from "react-icons/io5";
import { DashboardPages } from "../types";
import { FaToolbox } from "react-icons/fa";
import { motion } from "framer-motion";

const menuItems = ["Overview", "Reports", "Data"];
interface SideNavProps {}
const SideNav = (props: SideNavProps) => {
  const [activeItem, setActiveItem] = useState<DashboardPages>("Overview");
  return (
    <div className="w-[20%] border-r-[0.5] border-r-lineneutral h-screen p-5 flex flex-col justify-between">
      <div>
        {/* Brand section */}
        <div>
          <div className="text-blue-500 text-4xl font-bold">
            Blue<span className="text-white">Box</span>
          </div>
          <div className="text-sm text-grayneutral mt-2">
            AI powered fraud detection
          </div>
        </div>

        <div className="mt-10">
          <TextInput placeholder="Search for..." />
        </div>

        <div className="my-10">
          <div className="flex items-center gap-3 text-secondarycyan">
            <IoHomeSharp />
            <div className="text-xl font-bold">Dashboard</div>
          </div>

          <div className="flex ">
            <div className="mt-5 ml-5 flex flex-col gap-2 text-sm relative">
              {menuItems.map((item) => (
                <div key={item} className="relative w-full text-grayneutral">
                  {activeItem === item && (
                    <motion.div
                      layoutId="activeItem"
                      className="absolute inset-0 bg-darkblueneutral w-[300%] border-l-4 border-l-secondarycyan rounded-md"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 30,
                      }}
                    />
                  )}
                  <div
                    className={`relative z-10 cursor-pointer pl-3 py-3 ${
                      activeItem === item && "text-white"
                    }`}
                    onClick={() => setActiveItem(item)}
                  >
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`flex items-center gap-3 mt-10 ${
              activeItem === "Integrations" ? "text-white" : "text-grayneutral"
            }`}
          >
            <IoSettings />
            <div
              className="text-md cursor-pointer"
              onClick={() => setActiveItem("Integrations")}
            >
              Integrations
            </div>
          </div>
        </div>
      </div>

      {/* <button className="bg-white text-darkestneutral font-bold px-3 py-2 text-sm rounded-md w-full">
      Sign Out
    </button> */}
      <button className="bg-white  cursor-pointer text-darkestneutral font-bold px-3 py-2 text-sm rounded-md w-full flex items-center gap-2 justify-center">
        <FaToolbox />
        <div className="text-md" onClick={() => setActiveItem("Test Kit")}>
          Test Kit
        </div>
      </button>
    </div>
  );
};

export default SideNav;
