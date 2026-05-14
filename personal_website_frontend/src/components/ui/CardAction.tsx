import React, {ReactElement} from "react";
import {IoIosArrowForward} from "react-icons/io";

const CardAction = (
    {
        className,
    }:{
        className?: string;
    }
):ReactElement=>{
    return(
        <div className={`justify-end items-end card-actions ${className}`}>
            <IoIosArrowForward className="text-primary"/>
        </div>
    )
}

export default CardAction;