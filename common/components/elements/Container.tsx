interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  [propName: string]: React.ReactNode | string | undefined;
}

const Container = ({ children, className = "", ...others }: ContainerProps) => {
  return (
    <div
      className={`w-full max-w-full overflow-x-clip px-5 py-6 lg:mt-0 lg:p-8 ${className}`}
      {...others}
    >
      {children}
    </div>
  );
};

export default Container;
