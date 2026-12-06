"use client";

import React from "react";

import { MENU_ITEMS } from "@/common/constants/menu";

import Copyright from "../../elements/Copyright";
import Breakline from "../../elements/Breakline";
import Profile from "./Profile";
import Menu from "./Menu";
import MobileNavbar from "./MobileNavbar";
import MobileProfileBanner from "./MobileProfileBanner";

export default function Sidebar() {
  const filteredMenu = MENU_ITEMS?.filter((item) => item?.isShow);
  return (
    <header className="w-full lg:w-1/5">
      {/* Animated Mobile Top Navbar + Drawer */}
      <MobileNavbar />

      {/* Mobile Profile Banner (Home Page Only) */}
      <MobileProfileBanner />

      {/* Desktop Right-Sidebar Layout */}
      <div className="sticky top-0 z-10 hidden flex-col transition-all duration-300 lg:flex lg:py-8">
        <Profile />
        <Breakline />
        <Menu list={filteredMenu} />
        <Breakline />
        <Copyright />
      </div>
    </header>
  );
}
