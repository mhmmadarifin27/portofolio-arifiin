interface SectionSubHeadingProps {
  children: React.ReactNode;
}

const SectionSubHeading = ({ children }: SectionSubHeadingProps) => {
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-center text-sm text-neutral-600 dark:text-neutral-400">
      {children}
      <span className="h-1 w-8 rounded-full bg-primary/80" />
    </div>
  );
};

export default SectionSubHeading;
