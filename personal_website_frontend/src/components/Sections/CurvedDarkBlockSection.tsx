const CurvedDarkBlockSection = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
    return (
        <section className={className + " section-padding"}>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-curved-black-block-section-desktop" clipPathUnits="objectBoundingBox">
                    <path
                      d="
                    M 0,0.7 Q 0.004,0.55 0.02,0.56L
                    0.62,0.56 Q 0.64,0.57 0.65,0.42 L
                    0.67,0.16 Q 0.68,0 0.70,0 L
                    0.98,0 Q 0.999,0 1,0.22 L
                    1,1 L
                    0,1
                     Z"
                    />
                    </clipPath>
                </defs>
            </svg>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-curved-black-block-section-mobile" clipPathUnits="objectBoundingBox">
                        <path
                            d="
                                M 0,0.5 Q 0.002,0.35 0.04,0.36  L
                                0.63,0.36  Q 0.65,0.34 0.65,0.32 L
                                0.67,0.16  Q 0.68,0 0.70,0 L
                                0.92,0  Q 1,0 1,0.22 L
                                1,1 L
                                0,1 Z
                                "
                        />
                    </clipPath>
                </defs>
            </svg>
            <div className="
            black-background
            [clip-path:url(#clip-curved-black-block-section-mobile)]
            md:[clip-path:url(#clip-curved-black-block-section-desktop)]
            w-full h-[100px] mb-[-2px]" />
            <div className="black-background text-white p-8 rounded-b-[18px]">
            {children}
            </div>
        </section>
    );
};

export default CurvedDarkBlockSection;
