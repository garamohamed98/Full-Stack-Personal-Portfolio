import { TextareaHTMLAttributes } from "react";

interface InputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  placeholder?: string;
}

const Textarea = (
    {
      className = "",placeholder, ...props
    }: InputProps
) => {
  return (
    <label className={"floating-label " + className}>
      <span>{placeholder}</span>
      <textarea
          className={`textarea textarea-ghost border border-black/50 ${className}`}
          placeholder={placeholder}
          {...props}
      />
    </label>
  );
};

export default Textarea;
