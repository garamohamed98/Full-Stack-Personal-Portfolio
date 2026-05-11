const CurvedCard = (
    {
      children,
        className,
    }: {
      children: React.ReactNode
      className?: string
    }) => {
  return (
    <div
      style={{ filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))" }}
      className={className}
    >
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="clip-card" clipPathUnits="objectBoundingBox">
            <path
              d="
            M 0,0.7 Q 0.007,0.56 0.03,0.56L 
            0.62,0.56 Q 0.64,0.57 0.65,0.42 L 
            0.67,0.16 Q 0.68,0 0.72,0 L 
            0.96,0 Q 0.99,0 1,0.22 L 
            1,1 L 
            0,1 
             Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="bg-white-base [clip-path:url(#clip-card)] w-full h-[40px] mb-[-2px]"></div>
      <div className="bg-white-base rounded-b-lg  px-8 pt-8">{children}</div>
    </div>
  );
};

export default CurvedCard;
