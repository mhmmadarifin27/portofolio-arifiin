"use client";

import Sidebar from "./sidebar";
import ThemePatternBackground from "../elements/ThemePatternBackground";
import CustomCursor from "../elements/CustomCursor";
import BatmanMascot from "../elements/BatmanMascot";

interface LayoutsProps {
  children: React.ReactNode;
}

const Layouts = ({ children }: LayoutsProps) => {
  return (
    <>
      <ThemePatternBackground />
      <CustomCursor />
      <BatmanMascot />
      <Sidebar />
      <div className="relative z-10 w-full overflow-x-clip pb-24 lg:py-4 lg:pb-8 lg:pr-24 xl:pr-0">
        <main className="mx-auto w-full min-w-0 max-w-[854px] transition-all duration-300">
          {children}
        </main>
      </div>
    </>
  );
};

export default Layouts;
