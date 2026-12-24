import clsx from "clsx";

interface BreaklineProps {
  className?: string;
  [propName: string]: string | undefined;
}

const Breakline = ({ className = "", ...others }: BreaklineProps) => {
  return (
    <div
      role="separator"
      aria-hidden="true"
      className={clsx("my-6 h-[6px] w-full rounded-full opacity-90", className)}
      style={{
        backgroundImage:
          "repeating-linear-gradient(-45deg, var(--theme-accent) 0px, var(--theme-accent) 3.5px, transparent 3.5px, transparent 9px)",
      }}
      {...others}
    />
  );
};

export default Breakline;
