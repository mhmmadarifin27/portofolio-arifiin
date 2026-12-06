interface SkillCardProps {
  name: string;
  icon: React.JSX.Element;
  color: string;
}

const SkillCard = ({ name, icon, color }: SkillCardProps) => {
  return (
    <div className="px-2">
      <div className="flex w-full items-center space-x-2.5 rounded-full border border-neutral-300/80 bg-neutral-100/85 px-4 py-2 text-sm font-medium text-neutral-800 shadow-sm backdrop-blur-sm transition-colors duration-200 hover:border-primary/60 dark:border-neutral-700/80 dark:bg-neutral-800/85 dark:text-neutral-100">
        <div className={`flex h-5 w-5 items-center justify-center ${color}`}>
          {icon}
        </div>
        <div className="whitespace-nowrap">{name}</div>
      </div>
    </div>
  );
};

export default SkillCard;
