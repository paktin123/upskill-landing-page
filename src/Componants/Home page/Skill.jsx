import React, { useState, useEffect } from "react";
import uiuximg from "../../assets/Skill img/ui ux.jpg";
import productivityimg from "../../assets/Skill img/producativity.jpg";
import photographyimg from "../../assets/Skill img/photography.jpg";
import phytonimg from "../../assets/Skill img/phyton.jpg";
import digitalimg from "../../assets/Skill img/Financial_Planning.jpg";
import Creativeimg from "../../assets/Skill img/Creative_Writing.jpg";
import finacailimg from "../../assets/skill img/Financial_Planning.jpg";

const courses = [
  {
    id: 1,
    title: "Learn Advance UI/UX Design with Figma from Scratch",
    rating: 5,
    reviews: 340,
    duration: "06 hr 20 mins",
    date: "20-06-2025",
    author: "Shang Watson",
    price: "$120.00",
    image: uiuximg,
  },
  {
    id: 2,
    title: "Productivity Masterclass: Create a Custom System that Works",
    author: "Rana Intishib",
    lessons: 22,
    duration: "3 h 20 m",
    image: productivityimg,
  },
  {
    id: 3,
    title: "Mastering React: From Basics to Advanced",
    author: "Eva Long",
    lessons: 30,
    duration: "8 h 10 m",
    image: productivityimg,
  },
  {
    id: 4,
    title: "Photography Essentials: Capture Stunning Photos",
    author: "Mark Finch",
    lessons: 18,
    duration: "5 h 45 m",
    image: photographyimg,
    isVideo: true,
  },
  {
    id: 5,
    title: "Introduction to Digital Marketing Strategies",
    author: "Linda Grey",
    lessons: 25,
    duration: "7 h 00 m",
    image: digitalimg,
  },
  {
    id: 6,
    title: "Advanced Python Programming",
    author: "John Doe",
    lessons: 28,
    duration: "9 h 15 m",
    price: "$99.99",
    image: phytonimg,
  },
  {
    id: 7,
    title: "Creative Writing Workshop",
    author: "Samantha Lee",
    lessons: 15,
    duration: "4 h 30 m",
    image: Creativeimg,
  },
  {
    id: 8,
    title: "Basics of Financial Planning",
    author: "Michael Scott",
    lessons: 12,
    duration: "3 h 50 m",
    image: finacailimg,
  },
];

export default function Skills() {
  const [startIndex, setStartIndex] = useState(0);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getVisibleCount = () => {
    if (windowWidth < 640) return 1; // mobile
    if (windowWidth < 1024) return 2; // tablet
    return 4; // desktop
  };

  const visibleCount = getVisibleCount();
  const cardWidth = windowWidth < 640 ? windowWidth - 48 : 250;
  const cardMargin = 16; // 8px left + 8px right
  const totalCardWidth = cardWidth + cardMargin;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      prev + visibleCount < courses.length ? prev + 1 : prev
    );
  };

  return (
    <section className="py-12 bg-blue-50 flex flex-col items-center px-4">
      <h2 className="text-3xl font-bold mb-8 text-center max-w-4xl">
        Transforming Skills for Tomorrow’s Challenges
      </h2>

      {/* Carousel */}
      <div className="relative w-full max-w-[1080px] flex items-center">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          disabled={startIndex === 0}
          className="absolute left-0 bg-white rounded-full shadow p-2 disabled:opacity-30 hover:bg-gray-100 transition z-20"
          aria-label="Previous"
        >
          <svg
            className="w-6 h-6 text-blue-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        {/* Cards Wrapper */}
        <div
          className="flex overflow-hidden w-full mx-12"
          style={{ maxWidth: totalCardWidth * visibleCount }}
        >
          <div
            className="flex transition-transform duration-300"
            style={{
              width: totalCardWidth * courses.length,
              transform: `translateX(-${startIndex * totalCardWidth}px)`,
            }}
          >
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-lg shadow-lg flex-shrink-0 cursor-pointer"
                style={{ width: cardWidth, margin: "0 8px" }}
              >
                <div className="relative">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="rounded-t-lg w-full h-40 object-cover"
                  />
                  {course.isVideo && (
                    <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-40 rounded-t-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-12 w-12 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M14.752 11.168l-6.518-3.751A1 1 0 007 8.384v7.232a1 1 0 001.234.97l6.518-1.993a1 1 0 000-1.79z"
                        />
                      </svg>
                    </div>
                  )}
                </div>

                <div className="p-4">
                  {course.rating && (
                    <div className="flex items-center text-yellow-400 mb-1">
                      {"★".repeat(course.rating)}
                      <span className="text-gray-400 ml-2 text-xs">
                        {course.rating}.0 ({course.reviews} Reviews)
                      </span>
                    </div>
                  )}

                  <h3 className="font-semibold text-sm mb-2 line-clamp-2">
                    {course.title}
                  </h3>

                  <div className="text-gray-500 text-xs flex flex-wrap items-center gap-2 mb-2">
                    {course.duration && (
                      <div className="flex items-center gap-1">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 8v4l3 3"
                          />
                          <circle cx="12" cy="12" r="10" strokeWidth="2" />
                        </svg>
                        <span>{course.duration}</span>
                      </div>
                    )}
                    {course.lessons && (
                      <div className="flex items-center gap-1">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                        >
                          <rect
                            width="18"
                            height="14"
                            x="3"
                            y="5"
                            rx="2"
                            ry="2"
                            strokeWidth="2"
                          />
                        </svg>
                        <span>{course.lessons} lessons</span>
                      </div>
                    )}
                    {course.date && <div>{course.date}</div>}
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      {course.author && (
                        <>
                          <img
                            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                              course.author
                            )}`}
                            alt={course.author}
                            className="w-6 h-6 rounded-full"
                          />
                          <span className="text-blue-500 text-xs">
                            {course.author}
                          </span>
                        </>
                      )}
                    </div>
                    {course.price && (
                      <span className="font-semibold text-sm">
                        {course.price}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          disabled={startIndex + visibleCount >= courses.length}
          className="absolute right-0 bg-white rounded-full shadow p-2 disabled:opacity-30 hover:bg-gray-100 transition z-20"
          aria-label="Next"
        >
          <svg
            className="w-6 h-6 text-blue-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>

      {/* More Courses Button */}
      <button
        onClick={() => setShowAllCourses(true)}
        className="mt-10 px-8 py-2 rounded-full bg-gradient-to-r from-blue-400 to-sky-500 text-white font-semibold hover:opacity-90 transition"
      >
        More Courses
      </button>

      {/* Modal */}
      {showAllCourses && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 relative">
            <button
              onClick={() => setShowAllCourses(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-xl font-bold"
              aria-label="Close"
            >
              &times;
            </button>
            <h3 className="text-2xl font-bold mb-6 text-center">All Courses</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-gray-100 rounded-lg p-4 flex gap-4 items-center"
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-24 h-16 rounded-md object-cover flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-semibold text-lg">{course.title}</h4>
                    <p className="text-sm text-gray-600">By {course.author}</p>
                    <p className="text-sm text-gray-600">{course.duration}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
