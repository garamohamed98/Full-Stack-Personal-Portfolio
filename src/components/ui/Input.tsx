import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

const Input = ({ className = "", ...props }: InputProps) => {
  return <input className={`input input-ghost border border-black opacity-50 ${className}`} {...props} />;
};

export default Input;
