import React, {ReactElement, ReactNode} from "react";

const Badge = (
    {
        children,
    }:{
        children: ReactNode
    }
): ReactElement=>{
    return(
        <span className="badge badge-sm badge-soft badge-primary">{children}</span>
    )
}

export default Badge;