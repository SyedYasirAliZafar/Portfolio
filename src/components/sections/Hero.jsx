import React from "react";
import { ChevronDown, Star } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiMongodb,
  SiExpress,
  SiTypescript,
} from "react-icons/si";
import { heroData, aboutData } from "../../utils/constants";
import { scrollToSection } from "../../hooks/useScrollSpy";
import FadeIn from "../animations/FadeIn";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full mt-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-left">
            {/* Badge */}
            <FadeIn delay={0}>
              <div className="inline-flex items-center gap-2.5 px-[18px] py-[11px] mb-8 bg-linear-to-r from-primary/10 via-primary/15 to-primary/20 border border-primary/20 rounded-full">
                <Star className="w-4 h-4 text-white fill-white" />
                <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                  {heroData.title} | Based in {heroData.location}
                </span>
              </div>
            </FadeIn>

            {/* Heading */}
            <FadeIn delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 leading-tight">
                Syed Yasir Ali Zafar
              </h1>
              <h5 className="text-2xl md:text-2xl lg:text-2xl font-normal text-white mb-6 leading-tight">
                Mern Stack Developer
              </h5>
            </FadeIn>

            {/* Description */}
            <FadeIn delay={200}>
              <p className="text-lg text-white/70 max-w-137.5 mb-8">
                Building modern, scalable web applications with React, Node,
                Express and MongoDB, and cutting-edge technologies. Transforming
                ideas into exceptional digital experiences.
              </p>
            </FadeIn>

            {/* Button */}
            <FadeIn delay={300}>
              <button
                onClick={() => scrollToSection("contact")}
                className="inline-flex items-center gap-0 mb-12 group"
              >
                <div className="relative z-10 bg-white text-[#212121] rounded-[17px] px-[26px] py-[13px] text-base font-medium border border-white cursor-pointer active:scale-95 transition-all">
                  Get in Touch
                </div>
              </button>
            </FadeIn>

            {/* About Stats */}
            <FadeIn delay={400}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                {aboutData.map((item) => (
                  <div
                    key={item.id}
                    className="text-left border-r border-white/50 pr-10 last:border-r-0"
                  >
                    <div className="text-2xl font-normal text-primary mb-[8px] font-mono">
                      {item.value}
                    </div>
                    <p className="text-sm text-white leading-snug">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Image + Gradient */}

          <FadeIn delay={200}>
            <div className="relative flex justify-end">
              {/* Gradient Border Container with Spin */}
              <div className="relative w-full max-w-[500px] aspect-[4/5] rounded-2xl overflow-hidden">
                {/* Spinning Gradient Border */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <div className="absolute inset-[-2px] rounded-2xl bg-linear-to-r from-primary/20 via-primary/10 to-primary animate-spin-slow"></div>
                </div>

                {/* Image */}
                <div className="relative rounded-2xl overflow-hidden m-[2px] h-full">
                  <img
                    src="/picture.png"
                    alt="Hero"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>

                {/* Technical Logos */}
                <div className="absolute bottom-6 left-6 z-20">
                  <FadeIn delay={500}>
                    <div className="flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3 cursor-pointer">
                      <SiReact className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiNextdotjs className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiNodedotjs className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiExpress className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiMongodb className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiTailwindcss className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                      <SiTypescript className="w-6 h-6 text-primary hover:scale-110 transition-transform duration-300" />
                    </div>
                  </FadeIn>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}

     <button
  onClick={() => scrollToSection("about")}
  className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-20"
>
  <ChevronDown className="w-8 h-8 text-primary pointer-events-none" />
</button>
    </section>
  );
};

export default Hero;
