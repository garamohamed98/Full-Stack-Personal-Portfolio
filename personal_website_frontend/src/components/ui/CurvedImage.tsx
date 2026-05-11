import Image from "next/image";

const CurvedImage = ({
  height,
  src,
  alt,
    className,
}: {
  height: number;
  src: string;
  alt: string;
  className?: string;
}): React.ReactElement => {
  return (
    <div className={className}>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <clipPath id="clip-image" clipPathUnits="objectBoundingBox">
            <path
              d="
            M 0,0.05 Q 0.00,0.0 0.05,0 L 
            0.95,0 Q 1,0 1,0.05 L 

            1,0.85 Q 1,0.9 0.95,0.9 L 
            
            0.58,0.9 Q 0.535,0.895 0.525,0.925 L
            0.5,0.975 Q 0.49,0.995 0.475,1 L

            0.05, 1 Q 0, 1 0, 0.95 L 
             
             Z"
            />
          </clipPath>
        </defs>
      </svg>
      <div className="h-[450px] [filter:drop-shadow(0px_3px_2px_rgba(0,0,0,0.2))]">
        <div className=" bg-[#ffffff] [clip-path:url(#clip-image)]" style={{ height: height }}>
          <Image
              src={src}
              alt={alt}
              className="object-contain object-top "
              fill
          />
        </div>
      </div>

    </div>
  );
};

export default CurvedImage;
