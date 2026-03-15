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
        <div className={`avatar ${className}`}>
            <div className={`w-${avatarSize} rounded-full p-2 shadow-sm`}>
                <Image src={imageSrc} alt={imageAlt} width={imageWidth} height={imageHeight} className="object-contain" />
            </div>
        </div>
    )
}

export default Avatar;