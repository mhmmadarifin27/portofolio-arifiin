export type ServiceProps = {
  color: string;
  title: string;
  description: string;
  label: string;
  children: React.ReactNode;
  icon?: React.JSX.Element;
  className?: string;
  isShow?: boolean;
};
