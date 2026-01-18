import {ButtonHTMLAttributes, ReactNode} from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: ReactNode;
}

const Button = ({ className = "", children, ...props }: ButtonProps) => {
  return <button className={`btn btn-primary ${className}`} {...props}>{children}</button>;
};

export default Button;
