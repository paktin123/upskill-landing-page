import React, { useState } from "react";
import { FaQuoteLeft } from "react-icons/fa";
import { FiPlus, FiMinus } from "react-icons/fi";
import aboutImg from "../../assets/about-images/about-img.jpg"

export default function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(1); // default open item

  const faqs = [
    {
      question: "What is Upskill Learning Center?",
      answer:
        "Upskill Learning Center is a modern education platform focused on empowering students and professionals with the digital and professional skills they need to thrive in today's job market.",
    },
    {
      question: "Who can join Upskill Learning Center?",
      answer:
        "Anyone across Afghanistan who wants to improve their digital or professional skills can join. Our courses are designed for beginners, students, and professionals who want to upskill or change their career path.",
    },
    {
      question: "How do I enroll in a course?",
      answer:
        "You can easily enroll by visiting our website, selecting your desired course, and following the simple registration steps. Our team will guide you if you need help.",
    },
    {
      question: "Are the courses free or paid?",
      answer:
        "We offer both free and paid courses depending on the subject and depth of training. All details are mentioned on the course page before enrollment.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        {/* Left side - Image and Quote */}
        <div className="relative">
          <img
            src={aboutImg}
            alt="Upskill Learning Center"
            className="rounded-[50px] w-[500px] h-[600px] object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-white shadow-lg rounded-2xl p-5 max-w-sm">
            <FaQuoteLeft className="text-blue-500 text-2xl mb-2" />
            <h3 className="font-semibold text-gray-900 text-lg">
              Said Shah Ahmadi
            </h3>
            <p className="text-sm text-gray-500">Co-Founder</p>
            <p className="mt-2 text-gray-700 text-sm">
              At <span className="font-semibold">Upskill Learning Center</span>,
              we are on a mission to transform Afghanistan’s next generation by
              developing the skills that shape the future.
            </p>
          </div>
        </div>

        {/* Right side - Text and Accordion */}
        <div>
          <p className="text-blue-600 text-sm font-medium mb-2 border border-blue-100 px-3 py-1 rounded-full inline-block">
            Who we are
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-snug">
            Learn More About Upskill Learning Center
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`rounded-2xl transition-all duration-300 overflow-hidden ${
                  activeIndex === index ? "bg-blue-100" : "bg-white"
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left px-6 py-4 font-medium text-gray-900 focus:outline-none"
                >
                  {faq.question}
                  {activeIndex === index ? (
                    <FiMinus className="text-blue-600 text-xl" />
                  ) : (
                    <FiPlus className="text-gray-400 text-xl" />
                  )}
                </button>
                <div
                  className={`px-6 pb-4 text-gray-700 text-sm transition-all duration-300 ${
                    activeIndex === index ? "block" : "hidden"
                  }`}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>

          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-full shadow-md hover:bg-blue-700 transition">
            More About Us
          </button>
        </div>
      </div>
    </section>
  );
}
