"use client";

import dynamic from "next/dynamic";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

import Sidebar from "./sidebar";
import FallingDotPattern from "../elements/FallingDotPattern";

const Notif = dynamic(() => import("../elements/Notif"), { ssr: false });

interface LayoutsProps {
  children: React.ReactNode;
}

const Layouts = ({ children }: LayoutsProps) => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      delay: 50,
    });
  }, []);

  return (
    <>
      <FallingDotPattern />
      <div className="relative z-10 mx-auto w-full max-w-7xl overflow-x-clip pb-24 lg:px-12 lg:pb-0">
        <div className="mx-auto flex w-full flex-col lg:flex-row-reverse lg:justify-between lg:gap-5 lg:py-4">
          <Sidebar />
          <main className="w-full min-w-0 max-w-[854px] transition-all duration-300 lg:w-4/5">
            {children}
          </main>
        </div>
        <Notif />
      </div>
    </>
  );
};

export default Layouts;
