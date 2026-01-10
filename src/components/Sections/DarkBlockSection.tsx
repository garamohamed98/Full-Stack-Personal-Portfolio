const DarkBlockSection = ({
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
          <clipPath id="clip-card" clipPathUnits="objectBoundingBox">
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
      <div className="black-background [clip-path:url(#clip-card)] w-full h-[100px] mb-[-2px]"></div>
      <div className="black-background text-white p-8 rounded-b-[18px]">
        {children}
      </div>
    </section>
  );
};

export default DarkBlockSection;
