import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  placeholder?: string;
}

const Input = (
    {
        className = "",
        placeholder,
        ...props
    }:
    InputProps
) => {
  return (
      <label className={"floating-label " + className}>
          <span>{placeholder}</span>
          <input className={`input border border-black/50 w-full`} placeholder={placeholder} {...props} />
      </label>
  );
};

export default Input;
