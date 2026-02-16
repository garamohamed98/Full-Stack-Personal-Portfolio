import {FieldsetHTMLAttributes, ReactElement, ReactNode} from "react";

interface FieldSetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement>{
    className?: string;
    title: string;
    children?: ReactNode;
}

const  FieldSet = (
    {
        className = "",
        title,
        children,
        ...props
    }:FieldSetProps
):ReactElement=>{
    return (
        <fieldset className={`${className} fieldset bg-base-100 border-base-300 rounded-box  border p-4 m-0`} {...props}>
            <legend className="fieldset-legend">{title}</legend>
            {children}
        </fieldset>
    )
}

export default FieldSet;