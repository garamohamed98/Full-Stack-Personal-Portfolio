"use client";
import { ReactLenis } from "lenis/react";
import {ReactNode} from "react";

const LenisProvider = ({ children }: { children: ReactNode }) => {
    return (
        <ReactLenis
            root
            options={{
                duration: 1.2,
                easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            }}
        >
            {children}
        </ReactLenis>
    );
};

export default LenisProvider;