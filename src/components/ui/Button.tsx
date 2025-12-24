import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

const Button = ({ className = "", children, ...props }: ButtonProps) => {
  return <button className="btn btn-primary " >{children}</button>;
};

export default Button;
