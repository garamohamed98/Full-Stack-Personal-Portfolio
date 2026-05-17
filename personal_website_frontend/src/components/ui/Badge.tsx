import React, {ReactElement, ReactNode} from "react";

const Badge = (
    {
        children,
        badeType = "badge-soft"
    }:{
        children: ReactNode,
        badeType?: string
    }
): ReactElement=>{
    return(
        <span className={`badge badge-sm ${badeType} badge-primary`}>{children}</span>
    )
}

export default Badge;