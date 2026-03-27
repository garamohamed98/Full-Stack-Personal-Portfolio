import React, {ReactElement} from "react";
import Image from "next/image";

const Avatar = (
    {
        avatarSize,
        imageSrc,
        imageAlt,
        imageWidth,
        imageHeight,
        className,
    }:{
        avatarSize:number
        imageSrc:string;
        imageAlt:string;
        imageWidth: number;
        imageHeight: number;
        className?: string;
    }
): ReactElement=>{
    return (
        <div className={`avatar ${className} w-fit`}>
            <div className="rounded-full p-2 shadow-sm" style={{ width: avatarSize, height: avatarSize }}>
                <Image src={imageSrc} alt={imageAlt} width={imageWidth} height={imageHeight} className="object-contain w-full h-full" />
            </div>
        </div>
    )
}

export default Avatar;