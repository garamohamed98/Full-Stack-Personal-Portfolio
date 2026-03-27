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
        bodyClassName,
    }:{
        avatarSize:number
        imageSrc:string;
        imageAlt:string;
        imageWidth: number;
        imageHeight: number;
        className?: string;
        bodyClassName?: string;
    }
): ReactElement=>{
    return (
        <div className={`avatar ${className} w-fit`}>
            <div className={"rounded-full p-2 shadow-sm " + bodyClassName} style={{ width: avatarSize, height: avatarSize }}>
                <Image src={imageSrc} alt={imageAlt} width={imageWidth} height={imageHeight} className="object-contain w-full h-full" />
            </div>
        </div>
    )
}

export default Avatar;