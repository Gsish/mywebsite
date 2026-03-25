import React from "react";
import { FlipWords } from "@/components/ui/flip-words"; 

function Hero() {
  const words = ["Fullstack", "Backend", "Devops", "Ai", "Ui"];

  // Function to handle smooth scrolling
  const scrollToContent = () => {
    const nextSection = document.getElementById("experience");
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen flex flex-col items-center bg-gradient-to-l from-[oklch(90.1%_0.076_70.697)] via-orange-50 to-white overflow-hidden px-6 pb-20">

      {/* Pill */}
      <div className="pt-40 flex justify-center w-full">
        <div className="inline-block px-4 py-2 rounded-full border border-gray-300 bg-transparent shadow-sm">
          <p className="text-gray-900 text-sm font-medium">
            [ fmt.Println("just think plan and build") ]
          </p>
        </div>
      </div>

      {/* Main Heading */}
      <div className="relative z-10 flex flex-col items-center text-center mt-8">
        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tighter font-normal">
          <p className="mb-2">I am Niranjan Sonawane</p>
          <div className="text-black">
            <FlipWords words={words} /> Developer,
          </div>
        </div>
      </div>

      {/* Description */}
      <p className="pt-7 text-center text-neutral-800 text-base max-w-2xl mx-auto">
        Full Stack Backend Engineer with 3+ startup experience. Working remotely full-time, building scalable apps, UI, DevOps systems, and agentic AI pipelines using LangChain. Delivered 3+ freelance projects.
      </p>

      {/* Black Square Button */}
      <div className="mt-10">
        <button 
          onClick={scrollToContent}
          className="bg-black text-white px-10 py-4 rounded-none font-medium hover:bg-neutral-800 transition-all duration-300 active:scale-95"
        >
          VIEW MORE
        </button>
      </div>

    </div>
  );
}

export default Hero;