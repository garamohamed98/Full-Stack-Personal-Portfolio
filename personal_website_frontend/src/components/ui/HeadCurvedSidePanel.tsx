import {ReactElement, ReactNode} from "react";

const HeadCurvedSidePanel = (
    {
        children,
        className,
    }:{
        children:ReactNode;
        className?: string;
    }
):ReactElement => {
    return (
        <div className={className}>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-curved-black-block-section-desktop" clipPathUnits="objectBoundingBox">
                        <path
                            d="
                    M 0,0.7 Q 0.004,0.55 0.04,0.56L
                    0.50,0.56 Q 0.53,0.57 0.56,0.42 L
                    0.62,0.16 Q 0.65,0 0.70,0 L
                    0.96,0 Q 0.999,0 1,0.22 L
                    1,1 L
                    0,1
                     Z"
                        />
                    </clipPath>
                </defs>
            </svg>
            <div className="
            black-background
            [clip-path:url(#clip-curved-black-block-section-desktop)]
            w-full h-[100px] mb-[-2px]" />
            <div className="black-background text-white p-8 rounded-b-[18px]">{children}</div>
        </div>
    )
}

export default HeadCurvedSidePanel;