"use client"
import React, {HTMLAttributes, ReactElement, ReactNode} from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    className?: string;
    bodyClassName?: string;
    modalId?: string;
}

const Card = (
    {
        children,
        className,
        bodyClassName,
        modalId,
        ...props
    }: CardProps
) : ReactElement=>{
    return (
        <div
            {...props}
            className={`card cursor-pointer w-full bg-base-100 shadow-sm ${className}`}
            onClick={()=>{
                if (modalId) {
                    (document.getElementById(modalId) as HTMLDialogElement)?.showModal()
                }
            }}
        >
            <div className={`card-body ${bodyClassName}`}>
                {children}
            </div>
        </div>
    )
}

export default Card;