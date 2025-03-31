import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/free-mode";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

import { FreeMode, Pagination } from "swiper/modules";

import { RxArrowTopRight } from "react-icons/rx";
import { ServiceData } from "../swiperCard/Card";

const AboutUs = () => {
  return (
    <div>
      <Nav className="z-50 sticky" />
      <div className="items-center justify-start flex flex-col">
        <div className=" pt-24 pb-4 mb-8 w-full text-center bg-indigo-900">
          <h3
            className="text-white text-[32px]"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Professor
          </h3>
        </div>
        <div className="border bg-indigo-200 top-4 justify-start items-center flex flex-col w-auto h-[500px] mx-8 rounded-xl">
          <img
            src="JPed.jpg"
            alt="J-Ped"
            className="w-auto h-[61%] rounded-t-xl"
          ></img>
          <h3
            className="font-bold mt-8 mb-2 text-[20px]"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            ผศ.ดร.อรรถพล ป้อมสถิตย์
            <br />
          </h3>
          <h3
            className="text-[14px]"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            อาจารย์ประจำหลักสูตร, อาจารย์ที่ปรึกษา
          </h3>
        </div>
      </div>

      <div className="justify-items-center bg-indigo-900">
        <h3
          className="text-white text-[32px] mt-24 py-4"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Member
        </h3>
      </div>
      <div className="flex items-center justify-center flex-col my-8">
        <Swiper
          breakpoints={{
            340: {
              slidesPerView: 1,
              spaceBetween: 10,
            },
            700: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
          }}
          freeMode={true}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          modules={[FreeMode, Pagination]}
          className="max-w-[90%] lg:max-w-[80%] z-0"
        >
          {ServiceData.map((item) => (
            <SwiperSlide key={item.title} className="flex justify-center pb-20">
              <div className="flex flex-col items-start justify-end gap-6 group relative shadow-lg text-slate-900 rounded-xl px-6 py-8 h-[250px] w-[215px] lg:h-[400px] lg:w-[350px] bg-indigo-200">
                <div
                  className="absolute inset-0 bottom-32 bg-cover bg-end rounded-t-xl"
                  style={{ backgroundImage: `url(${item.backgroundImage})` }}
                ></div>

                <div className="relative flex flex-col gap-3">
                  <h1 className="text-[16px] lg:text-[20px] font-bold">
                    {item.title}
                  </h1>
                  <p className="lg:text-[18px]">{item.content}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;
