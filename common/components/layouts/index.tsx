"use client";

import UIHubFooter from "@/components/ui/ui-hub-footer";
import Breakline from "../elements/Breakline";
import Sidebar from "./sidebar";
import ThemePatternBackground from "../elements/ThemePatternBackground";
import CustomCursor from "../elements/CustomCursor";
import ChatWidget from "../elements/ChatWidget";

interface LayoutsProps {
  children: React.ReactNode;
}

const Layouts = ({ children }: LayoutsProps) => {
  return (
    <>
      <ThemePatternBackground />
      <CustomCursor />
      <ChatWidget />
      <Sidebar />
      <div className="relative z-10 w-full overflow-x-clip pb-0 lg:pt-4 lg:pb-0 lg:pr-24 xl:pr-0">
        <main className="mx-auto w-full min-w-0 max-w-[854px] transition-all duration-300">
          {children}
        </main>
        <div className="mx-auto mt-2 w-full max-w-[854px] px-5 lg:px-8">
          <Breakline className="my-0" />
        </div>
      </div>
      <div className="relative z-10 w-full">
        <UIHubFooter />
      </div>
    </>
  );
};

export default Layouts;
