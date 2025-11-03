import React, { useState } from "react";
import { FaStar, FaArrowRight, FaArrowLeft } from "react-icons/fa";
import { FaQuoteRight } from "react-icons/fa";
import ceo from "../assets/Home img/Testimonials img/ceo.jpg";
import deg from "../assets/Home img/Testimonials img/designer.jpg";
import dev from "../assets/Home img/Testimonials img/developer.jpg";
import marketing from "../assets/Home img/Testimonials img/marketing.jpg";

const testimonials = [
  {
    name: "David Miller",
    title: "Busy Professional",
    text: "UltraClear is a lifesaver! My busy schedule doesn't leave time for cleaning, but their reliable service keeps my apartment sparkling. The cleaners are professional and trustworthy, and booking online is a breeze.",
    image: ceo,
    rating: 5,
  },
  {
    name: "Farhad",
    title: "Family Man",
    text: "With kids and pets, keeping our house clean felt impossible. UltraClear changed the game! They customize the cleaning to our needs, and it's amazing to come home to a spotless haven after a long day.",
    image: deg,
    rating: 5,
  },
  {
    name: "Diana Perez",
    title: "Business Owner",
    text: "I love how easy it is to schedule a cleaning with UltraClear. The attention to detail and consistency make all the difference — my office has never looked better!",
    image: dev,
    rating: 5,
  },
  {
    name: "Ali Hidri",
    title: "Marketing",
    text: "I love how easy it is to schedule a cleaning with UltraClear. The attention to detail and consistency make all the difference — my office has never looked better!",
    image: marketing,
    rating: 5,
  },
  {
    name: "Sophia Johnson",
    title: "Entrepreneur",
    text: "UltraClear's service is phenomenal! They pay attention to every little detail and always leave my office spotless. Highly recommend them to anyone who values cleanliness and professionalism.",
    image: ceo,
    rating: 5,
  },
  {
    name: "Liam Brown",
    title: "Software Engineer",
    text: "I'm amazed at how reliable UltraClear is. Scheduling is effortless, and the cleaners are friendly and efficient. It’s the best cleaning service I’ve ever used.",
    image: dev,
    rating: 5,
  },
  {
    name: "Emma Wilson",
    title: "Designer",
    text: "The cleaners at UltraClear are so professional! They adapt to our needs and make sure every corner is spotless. It really takes the stress out of keeping my home clean.",
    image: deg,
    rating: 5,
  },
  {
    name: "Noah Davis",
    title: "Consultant",
    text: "UltraClear exceeded my expectations! The service is quick, thorough, and reliable. I always feel confident leaving them in my home or office.",
    image: marketing,
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const slidesPerView = 2;
  const totalSlides = Math.ceil(testimonials.length / slidesPerView);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % totalSlides);
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);

  return (
    <div className="bg-white py-10 px-4">
      <h2 className="text-3xl md:text-4xl font-semibold mb-10 text-center">
        What Our Students Say
      </h2>

      <div className="relative max-w-6xl mx-auto overflow-hidden">
        <div
          className="flex transition-transform duration-700"
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
        >
          {Array.from({ length: totalSlides }).map((_, groupIndex) => {
            const start = groupIndex * slidesPerView;
            const visibleCards = testimonials.slice(
              start,
              start + slidesPerView
            );

            return (
              <div
                key={groupIndex}
                className="min-w-full grid grid-cols-1 md:grid-cols-2 gap-6 px-2"
              >
                {visibleCards.map((t, index) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-xl overflow-hidden flex flex-col md:flex-row items-stretch hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex-1 p-5 flex flex-col justify-center">
                      <div className="flex items-center mb-3 justify-between">
                        <div className="flex items-start mb-2">
                          <FaQuoteRight className="text-[#E9EFF7] text-2xl ml-2" />
                        </div>

                        <div className="flex mr-2">
                          {Array.from({ length: t.rating }).map((_, i) => (
                            <FaStar
                              key={i}
                              className="text-[#15A0F4] text-sm mb-3 mr-[2px]"
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="font-semibold text-lg mb-1">{t.name}</h3>
                      <p className="text-gray-500 mb-2 text-sm">{t.title}</p>
                      <p className="text-gray-700 text-sm leading-relaxed line-clamp-4">
                        {t.text}
                      </p>
                    </div>

                    <div className="relative w-full md:w-[45%] h-[17rem]">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <div className="mt-6 relative h-[2px] bg-gray-200 w-1/2 mx-auto rounded">
          <div
            className="absolute h-[2px] bg-black transition-all duration-700"
            style={{
              width: `${((current + 1) / totalSlides) * 100}%`,
            }}
          ></div>
        </div>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={prevSlide}
            className="p-3 bg-white shadow-sm border rounded-full hover:bg-gray-100 transition"
          >
            <FaArrowLeft />
          </button>
          <button
            onClick={nextSlide}
            className="p-3 bg-blue-500 text-white shadow-sm rounded-full hover:bg-blue-600 transition"
          >
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
