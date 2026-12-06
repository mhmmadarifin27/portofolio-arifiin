"use client";

import dynamic from "next/dynamic";
import Sidebar from "./sidebar";
import ThemePatternBackground from "../elements/ThemePatternBackground";
import CustomCursor from "../elements/CustomCursor";

const Notif = dynamic(() => import("../elements/Notif"), { ssr: false });

interface LayoutsProps {
  children: React.ReactNode;
}

const Layouts = ({ children }: LayoutsProps) => {
  return (
    <>
      <ThemePatternBackground />
      <CustomCursor />
      <div className="relative z-10 mx-auto w-full max-w-7xl overflow-x-clip pb-24 lg:px-10 lg:pb-0">
        <div className="mx-auto flex w-full flex-col lg:flex-row-reverse lg:items-start lg:justify-between lg:gap-8 lg:py-4">
          <Sidebar />
          <main className="w-full min-w-0 flex-1 transition-all duration-300">
            {children}
          </main>
        </div>
        <Notif />
      </div>
    </>
  );
};

export default Layouts;
