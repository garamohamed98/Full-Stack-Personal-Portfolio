import {InputHTMLAttributes, ReactElement} from "react";

interface CheckBoxProps extends InputHTMLAttributes<HTMLInputElement>{
    className?: string;
    label?: string;
}

const Checkbox = (
    {
        className = "",
        label="",
        ...props
    }: CheckBoxProps
):ReactElement=>{
   return (
       <label className={`${className} label`}>
           <input type="checkbox" defaultChecked={false} className="checkbox" {...props} />
           {label}
       </label>
   )
}

export default Checkbox;