import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules"; // import modules
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export default function Carousel() {
  return (
    <Swiper
      spaceBetween={30}
      slidesPerView={1}
      loop={true}
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      navigation={true}
      modules={[Autoplay, Pagination, Navigation]} // register modules here
      className="rounded-lg"
    >
      <SwiperSlide>
        <img
          src="/images/B1.jpg"
          alt="Banner 1"
          className="w-full h-96 object-cover rounded-lg"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="/images/B3.jpg"
          alt="Banner 2"
          className="w-full h-96 object-cover rounded-lg"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="/images/B4.jpg"
          alt="Banner 3"
          className="w-full h-96 object-cover rounded-lg"
        />
      </SwiperSlide>
    </Swiper>
  );
}
