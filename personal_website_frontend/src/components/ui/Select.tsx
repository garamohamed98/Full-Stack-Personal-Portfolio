import {ReactNode, SelectHTMLAttributes} from "react";
interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>{
    className?: string;
    selectClassName?: string;
    placeholder?: string;
    children?: ReactNode;
}

const Select = ({className = "",children,selectClassName,placeholder, ...props}:SelectProps)=>{
    return (
        <label className={"floating-label " + className}>
            <span>{placeholder}</span>
            <select className={`select w-full ${selectClassName}`} {...props}>{children}</select>
        </label>
    )
};

export default Select;