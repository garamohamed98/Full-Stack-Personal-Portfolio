import React from "react";
import Image from "next/image";


const VerticalProjectsCarousel = ()=>{

    type imagesType = {
        src: string,
        alt: string,
    }

    function shuffleArray(array:imagesType[]) {
        const shuffled = [...array];

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

    const images: imagesType[] = [
        { src: "/images/projects/lingare/phone-reservation.png", alt: "Portrait 1" },
        { src: "/images/projects/lingare/phone-about.png", alt: "Portrait 2" },
        { src: "/images/projects/lingare/phone-activities.png", alt: "Portrait 3" },
        { src: "/images/projects/lingare/phone-contact.png", alt: "Portrait 4" },
        { src: "/images/projects/lingare/phone-home.png", alt: "Portrait 5" },
        { src: "/images/projects/lingare/phone-spaces.png", alt: "Portrait 6" },
        { src: "/images/projects/cinealphamahdia/phone-reservation.png", alt: "Portrait 7" },
        { src: "/images/projects/cinealphamahdia/phone-cart.png", alt: "Portrait 8" },
        { src: "/images/projects/cinealphamahdia/phone-home.png", alt: "Portrait 9" },
        { src: "/images/projects/cinealphamahdia/phone-login.png", alt: "Portrait 10" },
        { src: "/images/projects/cinealphamahdia/phone-movies.png", alt: "Portrait 11" },
        { src: "/images/projects/aiteachingplatform/phone.png", alt: "Portrait 12" },
        { src: "/images/projects/spaceagent/phone.png", alt: "Portrait 13" },
    ]

    const imagesShuffled1 =shuffleArray(images);
    const imagesShuffled2 =shuffleArray(images);

    return(
        <div className="h-[40vh] md:h-[60vh] min-h-0 flex flex-row justify-center  overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] [transform:perspective(1000px)_rotateX(20deg)] ">
            <div className="flex flex-col h-max animate-vertical gap-4 ">
                {[...imagesShuffled1, ...imagesShuffled1].map((image, index) => (
                    <div key={index} className="h-[25vh] md:h-[35vh] aspect-[9/16] relative shrink-0 mx-auto">
                        <Image src={image.src} alt={image.alt} fill className="object-contain object-center" />
                    </div>
                ))}
            </div>
            <div className="flex flex-col h-max animate-vertical-reverse gap-4 ">
                {[...images, ...images].map((image, index) => (
                    <div key={index} className="h-[25vh] md:h-[35vh] aspect-[9/16] relative shrink-0 mx-auto">
                        <Image src={image.src} alt={image.alt} fill className="object-contain object-center" />
                    </div>
                ))}
            </div>
            <div className="flex flex-col h-max animate-vertical gap-4 ">
                {[...imagesShuffled2, ...imagesShuffled2].map((image, index) => (
                    <div key={index} className="h-[25vh] md:h-[35vh] aspect-[9/16] relative shrink-0 mx-auto">
                        <Image src={image.src} alt={image.alt} fill className="object-contain object-center" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default VerticalProjectsCarousel;