"use client";
import ServiceCard from "@/components/ui/ServiceCard";
import { useEffect, useState } from "react";
import { FaFilm } from "react-icons/fa6";
import { Swiper, SwiperSlide } from "swiper/react";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import {
  Navigation,
  EffectCoverflow,
  Pagination,
  Mousewheel,
  Parallax,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/mousewheel";
import "swiper/css/parallax";
import "swiper/css/autoplay";

const ServiceCarousel = (): React.ReactElement => {
  const [data, setData] = useState([
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
    {
      title: "Production & montage vidéo",
      icon: FaFilm,
      description:
        "Nous produisons des vidéos percutantes qui mettent en valeur votre activité — qu’il s’agisse de vidéos promotionnelles, de témoignages clients ou de contenus pour les réseaux sociaux qui captent l’attention et génèrent de l’engagement.",
      href: "/",
    },
  ]);

  return (
    <Swiper
      effect={"coverflow"}
      grabCursor={true}
      centeredSlides={true}
      loop={true}
      slidesPerView={"auto"}
      mousewheel={true}
      parallax={true}
      pagination={{
        el: ".swiper-pagination",
        clickable: true,
        renderBullet: (index, className) => {
          return `<span class="${className}" style="background-color: var(--red); width: 8px; height: 8px;"></span>`;
        },
      }}
      navigation={{
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
        addIcons: false,
      }}
      coverflowEffect={{
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2.5,
        slideShadows: true,
      }}
      className="swiper_container"
      modules={[
        EffectCoverflow,
        Pagination,
        Navigation,
        Mousewheel,
        Parallax,
        Autoplay,
      ]}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
      breakpoints={{
        0: {
          effect: "slide",
          centeredSlides: true,
          slidesPerView: 1,
          spaceBetween: 20,
          coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 0,
            modifier: 0,
            slideShadows: true,
          },
          autoplay: false,
        },
        768: {
          effect: "coverflow",
          slidesPerView: "auto",
          coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
            slideShadows: true,
          },
        },
      }}
    >
      {data.map((cardData, index) => {
        return (
          <SwiperSlide
            key={index}
            className="!w-[100%] max-w-[100vw] md:!w-auto md:max-w-none!flex !justify-center"
          >
            <ServiceCard
              title={cardData.title}
              Icon={cardData.icon}
              description={cardData.description}
              href={cardData.href}
            >
              voire les offres
            </ServiceCard>
          </SwiperSlide>
        );
      })}
      <div className="slider-controler">
        <div className="swiper-button-prev slider-arrow !hidden md:!block">
          <IoIosArrowBack color="var(--red)" />
        </div>
        <div className="swiper-button-next slider-arrow !hidden md:!block">
          <IoIosArrowForward color="var(--red)" />
        </div>
        <div className="swiper-pagination"></div>
      </div>
    </Swiper>
  );
};

export default ServiceCarousel;
