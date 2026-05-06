import React, {ReactElement, ReactNode} from "react";
import {IoIosArrowForward} from "react-icons/io";

const CardAction = ():ReactElement=>{
    return(
        <div className="justify-end card-actions">
            <IoIosArrowForward className="text-primary"/>
        </div>
    )
}

export default CardAction;