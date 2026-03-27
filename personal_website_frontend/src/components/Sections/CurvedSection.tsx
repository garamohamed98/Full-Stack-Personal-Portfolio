import {ReactElement, ReactNode} from "react";

const CurvedSection = ({
                           children,
                           className,
                       }: {
    children: ReactNode;
    className? : string;
}): ReactElement => {
    return (
        <div className="relative w-full">
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-desktop" clipPathUnits="objectBoundingBox">
                        <path
                            d="
            M 0,0.4 Q 0.004,0.6 0.015,0.6 L
            0.66,0.6 Q 0.67,0.60 0.68,0.52 L
            0.70,0.32 Q 0.71,0.20 0.72,0.2 L
            0.983, 0.2 Q 0.997,0.15 1, 0 L
            1,1 L
            0,1 Z"
                        />
                    </clipPath>
                </defs>
            </svg>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-mobile" clipPathUnits="objectBoundingBox">
                        <path
                            d="
            M 0,0.25 Q 0.001,0.39 0.02,0.4 L
            0.46,0.4 Q 0.47,0.4 0.48,0.32 L
            0.50,0.20 Q 0.505,0.145 0.52,0.15 L
            0.98, 0.15 Q 0.998,0.15 1, 0 L
            1,1 L
            0,1 Z"
                        />
                    </clipPath>
                </defs>
            </svg>
            <div
                className="w-full h-[50px] md:h-[100px] bg-base-100 absolute -top-10 md:-top-15 left-0
        [clip-path:url(#clip-mobile)]
        md:[clip-path:url(#clip-desktop)]
        "
            >

            </div>
            <section className={className}>
                {children}
            </section>
        </div>
    );
};

export default CurvedSection;
