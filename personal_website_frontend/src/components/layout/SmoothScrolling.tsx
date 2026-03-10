"use client"

import { useEffect } from "react";
import Lenis from "lenis"

const SmoothScrolling = () => {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        })

        let animationFrame: number

        function raf(time: number): void {
            lenis.raf(time)
            animationFrame = requestAnimationFrame(raf)
        }

        animationFrame = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(animationFrame)
            lenis.destroy()
        }

    }, []);
    return null
}

export default SmoothScrolling;