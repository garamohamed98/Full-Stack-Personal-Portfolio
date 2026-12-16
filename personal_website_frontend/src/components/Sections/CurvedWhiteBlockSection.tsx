import {ReactElement, ReactNode} from "react";
import FadeInUpDiv from "@/components/ui/FadeInUpDiv";

const CurvedWhiteBlockSection = (
    {
        children,
        bodyClassName,
        className,
        animate = true
    }:
    {
        children:ReactNode;
        bodyClassName?:string;
        className?:string;
        animate?:boolean;
    }
):ReactElement => {
    if(!animate){
        return (
            <div
                className={className}
                style={{ filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))"}}
            >
                <Content bodyClassName={bodyClassName}>
                    {children}
                </Content>
            </div>
        )
    }
    return (
        <FadeInUpDiv
            className={className}
            style={{ filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))"}}
        >
            <Content bodyClassName={bodyClassName}>
                {children}
            </Content>
        </FadeInUpDiv>
    );
}

export default CurvedWhiteBlockSection;

const Content = (
    {
        children,
        bodyClassName,
    }:{
        children:ReactNode;
        bodyClassName?:string;
    }
):ReactElement=>{
    return (
        <>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-curved-white-block-section-desktop" clipPathUnits="objectBoundingBox">
                        <path
                            d="
                            M 0,0.22 Q 0,0 0.02,0 L
                            0.30,0 Q 0.32,0 0.33,0.16 L
                            0.35,0.42 Q 0.36,0.57 0.37,0.56 L
                            0.98,0.56 Q 0.996,0.55 1,0.7 L
                            1,1 L
                            0,1 Z
                            "
                        />
                    </clipPath>
                </defs>
            </svg>
            <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                    <clipPath id="clip-curved-white-block-section-mobile" clipPathUnits="objectBoundingBox">
                        <path
                            d="
                            M 0,0.22 Q 0,0 0.02,0 L
                            0.30,0 Q 0.32,0 0.33,0.16 L
                            0.35,0.32 Q 0.35,0.34 0.37,0.36 L
                            0.96,0.36 Q 0.998,0.35 1,0.5 L
                            1,1 L
                            0,1 Z
                            "
                        />
                    </clipPath>
                </defs>
            </svg>
            <div className="
            bg-white-base
            [clip-path:url(#clip-curved-white-block-section-mobile)]
            md:[clip-path:url(#clip-curved-white-block-section-desktop)]
            w-full h-[100px]
            mb-[-2px]" />
            <div className={bodyClassName +" bg-white-base text-black !pt-10 p-8 rounded-b-[18px] -mt-4"}>
                {children}
            </div>
        </>
    )
}