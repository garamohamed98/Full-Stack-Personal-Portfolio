import { TextareaHTMLAttributes } from "react";

interface InputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
}

const Textarea = ({ className = "", ...props }: InputProps) => {
  return (
    <textarea
      className={`textarea textarea-ghost border border-black opacity-50 ${className}`}
      {...props}
    />
  );
};

export default Textarea;
