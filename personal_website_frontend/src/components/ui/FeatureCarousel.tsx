"use client"

import * as React from "react"
import Image from "next/image" // remove and use <img> if you're on Vite
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

const slides = [
    { src: "/images/projects/lingare/phone-reservation.png", alt: "Portrait 1" },
    { src: "/images/projects/cinealphamahdia/phone-reservation.png", alt: "Portrait 2" },
    { src: "/images/projects/spaceagent/phone.png", alt: "Portrait 3" },
    { src: "/images/projects/aiteachingplatform/phone.png", alt: "Portrait 4" },
]

const loopedSlides = [...slides, ...slides]
const totalSlides = loopedSlides.length

const CARD_W_MOBILE = 175
const CARD_W_MD = 250
const ASPECT = 600 / 280
const PULL_RATIO = 0.6
const SWIPE_DISTANCE = 30
const AUTOPLAY_DELAY = 3000 // ms between slides (the card animation itself takes 500ms)

function useIsMd() {
    const [isMd, setIsMd] = React.useState(false)
    React.useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)")
        const update = () => setIsMd(mq.matches)
        update()
        mq.addEventListener("change", update)
        return () => mq.removeEventListener("change", update)
    }, [])
    return isMd
}

export default function FeatureCarousel() {
    const [api, setApi] = React.useState<CarouselApi>()
    const [current, setCurrent] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    const startX = React.useRef<number | null>(null)

    const isMd = useIsMd()
    const CARD_W = isMd ? CARD_W_MD : CARD_W_MOBILE
    const CARD_H = Math.round(CARD_W * ASPECT)
    const PULL = Math.round(CARD_W * PULL_RATIO)

    React.useEffect(() => {
        if (!api) return
        const onSelect = () => setCurrent(api.selectedScrollSnap())
        onSelect()
        api.on("select", onSelect)
        api.on("reInit", onSelect)
        return () => {
            api.off("select", onSelect)
        }
    }, [api])

    React.useEffect(() => {
        api?.reInit()
    }, [api, CARD_W])

    // Autoplay: after every slide change, wait AUTOPLAY_DELAY then go to the next one.
    // Depending on `current` means a manual click/swipe restarts the timer automatically.
    React.useEffect(() => {
        if (!api || paused) return
        const id = setTimeout(() => api.scrollPrev(), AUTOPLAY_DELAY)
        return () => clearTimeout(id)
    }, [api, current, paused])

    const start = (x: number) => {
        startX.current = x
        setPaused(true)
    }
    const end = (x: number) => {
        setPaused(false)
        if (startX.current === null || !api) return
        const dx = x - startX.current
        startX.current = null
        if (dx <= -SWIPE_DISTANCE) api.scrollNext()
        else if (dx >= SWIPE_DISTANCE) api.scrollPrev()
    }

    return (
        <div className="relative mx-auto w-full ">

            <Carousel
                setApi={setApi}
                opts={{ align: "center", loop: true, watchDrag: false }}
                className=" w-full select-none"
                onTouchStart={(e) => start(e.touches[0].clientX)}
                onTouchEnd={(e) => end(e.changedTouches[0].clientX)}
                onTouchCancel={() => {
                    startX.current = null
                    setPaused(false)
                }}
                onMouseDown={(e) => start(e.clientX)}
                onMouseUp={(e) => end(e.clientX)}
                // pause while the mouse is over the carousel
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => {
                    startX.current = null
                    setPaused(false)
                }}
            >
                <CarouselContent className="ml-0 touch-pan-y items-center ">
                    {loopedSlides.map((slide, index) => {
                        const isActive = index === current
                        const isLeftActive = (index + 1) % totalSlides === current
                        const isLeftHidden = (index + 2) % totalSlides === current
                        const isRightActive = (index - 1 + totalSlides) % totalSlides === current
                        const isRightHidden = (index - 2 + totalSlides) % totalSlides === current
                        const isVisible = isActive || isLeftActive || isRightActive
                        const shift =
                            isLeftActive || isLeftHidden
                                ? PULL
                                : isRightActive || isRightHidden
                                    ? -PULL
                                    : 0
                        const scale = isActive ? 1 : 0.9

                        return (
                            <CarouselItem
                                key={index}
                                style={{
                                    flexBasis: CARD_W,
                                    zIndex: isActive ? 20 : isVisible ? 10 : 0,
                                }}
                                className="relative touch-pan-y pl-0"
                            >
                                <div
                                    style={{
                                        width: CARD_W,
                                        height: CARD_H,
                                        transform: `translateX(${shift}px) scale(${scale})`,
                                    }}
                                    className={cn(
                                        "relative overflow-hidden rounded-lg",
                                        "transition-all duration-500 ease-out",
                                        isActive ? "opacity-100 shadow-2xl" : "opacity-60 blur-[6px]",
                                        !isVisible && "opacity-0"
                                    )}
                                >
                                    <Image
                                        src={slide.src}
                                        alt={slide.alt}
                                        fill
                                        sizes={`${CARD_W}px`}
                                        draggable={false}
                                        className="pointer-events-none select-none object-cover"
                                        priority={index === 0}
                                    />
                                </div>
                            </CarouselItem>
                        )
                    })}
                </CarouselContent>
            </Carousel>
        </div>
    )
}