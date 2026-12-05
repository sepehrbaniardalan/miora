"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
export default function MainSwiper() {
  return (
    <div className="w-full px-5">
      <Swiper
        dir="rtl"
        modules={[Pagination, Autoplay]}
        slidesPerView={1.08}
        spaceBetween={12}
        pagination={{
          el: ".sale-swiper-pagination",
          clickable: true,
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="sale-swiper"
      >
        {[1, 2,3].map((item) => (
          <SwiperSlide key={item}>
            <img
              src="/slide/Poster_01.png"
              alt="Poster"
              className="w-full rounded-2xl object-cover"
            />
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="sale-swiper-pagination mt-2 flex items-center justify-center" />
    </div>
  );
}