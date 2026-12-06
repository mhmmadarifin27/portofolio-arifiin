export type BentoItemProps = {
  title: string;
  description: string;
  label?: string;
  icon?: React.JSX.Element;
  visual?: React.ReactNode;
  href?: string;
  colSpan?: number;
  className?: string;
  isShow?: boolean;
};
