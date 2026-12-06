"use client";

import Marquee from "react-fast-marquee";

interface MarqueeElementProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  speed?: number;
  withPadding?: boolean;
}

const MarqueeElement = ({
  children,
  direction = "left",
  speed = 28,
  withPadding = true,
}: MarqueeElementProps) => {
  return (
    <Marquee
      direction={direction}
      speed={speed}
      pauseOnHover
      autoFill
      className={withPadding ? "py-2" : ""}
    >
      {children}
    </Marquee>
  );
};

export default MarqueeElement;
