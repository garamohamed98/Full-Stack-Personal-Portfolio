import {ReactElement} from "react";
import Image from "next/image";

const ImageCarouselCard = (
    {
        src,
        alt,
        className,
    }:{
        src: string;
        alt: string;
        className: string;
    }
    ):ReactElement=>{

    return(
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
            <div className="h-[300px] [clip-path:url(#clip-image)]">
                <Image
                    src={src}
                    alt={alt}
                    width={20}
                    height={30}
                    className="h-full w-auto "
                    priority
                />
            </div>
        </div>

    );
}

export default ImageCarouselCard;