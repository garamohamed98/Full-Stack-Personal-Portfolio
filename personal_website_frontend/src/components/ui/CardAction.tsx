import React, {ReactElement, ReactNode} from "react";
import {IoIosArrowForward} from "react-icons/io";

const CardAction = ({children}:{children:ReactNode}):ReactElement=>{
    return(
        <div className="justify-end card-actions">
            <div className="badge badge-outline badge-primary"><div>{children}</div><IoIosArrowForward /> </div>
        </div>
    )
}

export default CardAction;