import StarsBackground from "@/components/ui/StarsBackground";
import React from "react";

const Experiment = ()=>{
    return (
        <div className="absolute top-0 left-0 h-[100vh] w-[100vw] bg-red relative z-1000">
            <StarsBackground className="absolute overflow-hidden inset-0 -z-1 w-full h-full" />
        </div>
    )
}

export default Experiment