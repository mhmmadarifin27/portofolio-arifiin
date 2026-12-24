interface PageHeadingProps {
  title?: string;
  description?: string;
}

const PageHeading = ({ title, description }: PageHeadingProps) => {
  return (
    <div className="mb-8 flex flex-col items-center space-y-1.5 text-center">
      <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        {title}
      </h1>
      {description ? (
        <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          {description}
        </p>
      ) : null}
      <span className="mt-1 h-1 w-10 rounded-full bg-primary" />
    </div>
  );
};

export default PageHeading;
