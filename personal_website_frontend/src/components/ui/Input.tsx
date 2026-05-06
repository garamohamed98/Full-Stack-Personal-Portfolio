import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  className?: string;
  inputClassName?: string;
  placeholder?: string;
}

const Input = (
    {
        className = "",
        inputClassName = "",
        placeholder,
        ...props
    }:
    InputProps
) => {
  return (
      <label className={"floating-label " + className}>
          <span>{placeholder}</span>
          <input className={`input input-bordered w-full ${inputClassName}`} placeholder={placeholder} {...props} />
      </label>
  );
};

export default Input;
