import React from "react";
import {
  FaJs,
  FaNodeJs,
  FaPencilRuler,
  FaSketch,
  FaRobot,
} from "react-icons/fa";
import { MdOutlineAccountBalance } from "react-icons/md";

const courses = [
  {
    id: 1,
    icon: <FaJs className="text-yellow-500 text-4xl" />,
    title: "Frontend",
    subtitle: "Development",
  },
  {
    id: 2,
    icon: <FaNodeJs className="text-teal-500 text-4xl" />,
    title: "Backend",
    subtitle: "Development",
  },
  {
    id: 3,
    icon: <FaPencilRuler className="text-blue-600 text-4xl" />,
    title: "Graphic",
    subtitle: "Design",
  },
  {
    id: 4,
    icon: <FaSketch className="text-orange-500 text-4xl" />,
    title: "UI/UX",
    subtitle: "Design",
  },
  {
    id: 5,
    icon: <MdOutlineAccountBalance className="text-blue-400 text-4xl" />,
    title: "Accounting &",
    subtitle: "Finance",
  },
  {
    id: 6,
    icon: <FaRobot className="text-gray-400 text-4xl" />,
    title: "AI",
    subtitle: "Artificial Intelligence",
  },
];

export default function CoursesSection() {
  return (
    <section className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white shadow-md rounded-2xl py-6 px-4 hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center"
            >
              <div className="bg-gray-50 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                {course.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                {course.title}
              </h3>
              <p className="text-base text-gray-700">{course.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
