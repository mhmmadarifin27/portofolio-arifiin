interface SectionHeadingProps {
  title: string;
  icon?: React.ReactNode;
  className?: string;
}

const SectionHeading = ({
  title,
  icon,
  className = "",
}: SectionHeadingProps) => {
  return (
    <div
      className={`flex items-center justify-center gap-2 text-center text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 ${className}`}
    >
      {icon ? <i className="text-primary">{icon}</i> : null}
      <h2 className="capitalize">{title}</h2>
    </div>
  );
};

export default SectionHeading;
