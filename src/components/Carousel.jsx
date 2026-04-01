import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

import { Autoplay } from "swiper/modules";

export default function Carousel() {
  return (
    <Swiper
      modules={[Autoplay]}
      autoplay={{ delay: 3000 }}
      loop={true}
      className="h-75"
    >
      <SwiperSlide>
        <div className="flex items-center justify-center h-full text-2xl">
          Build resilient businesses
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="flex items-center justify-center h-full text-2xl">
          Survive tough environments
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <div className="flex items-center justify-center h-full text-2xl">
          Grow sustainably
        </div>
      </SwiperSlide>
    </Swiper>
  );
}