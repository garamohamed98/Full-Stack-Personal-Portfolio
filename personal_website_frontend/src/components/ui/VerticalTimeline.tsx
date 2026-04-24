import {ReactElement, ReactNode} from "react";

const VerticalTimeline = (
    {
        children,
    }:{
        children: ReactNode;
    }
):ReactElement => {
    return (
        <ul className="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical">
            {children}
        </ul>
    )
}

export default VerticalTimeline;