import React, {HTMLAttributes, ReactElement, ReactNode} from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    className?: string;
}

const Card = (
    {
        children,
        className,
        ...props
    }: CardProps
) : ReactElement=>{
    return (
        <div {...props} className={`card w-full bg-base-100 shadow-sm ${className}`}>
            <div className="card-body">
                {children}
            </div>
        </div>
    )
}

export default Card;