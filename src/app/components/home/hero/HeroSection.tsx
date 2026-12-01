"use client";

import Image from "next/image";
import AnimatedIntro from "./AnimatedIntro";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Particles from "./Particles";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="h-screen relative flex justify-center mt-4 items-center overflow-hidden flex-col"
    >
      <div style={{ width: "100%", height: "600px", position: "relative" }}>
        <Particles
          particleColors={["#ffffff", "#ffffff", "#ffffff"]}
          particleCount={500}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
          sizeRandomness={1}
          shape="circle"
          depthOfField={0}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={1}
          hoverRadius={140}
          drift="none"
          driftSpeed={1}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={20}
          variation={0}
          opacity={1}
          clickBurst
          intro
          lightMode={false}
        />
      </div>

      <div className="absolute z-10 flex flex-col items-center">
        <div className="w-37 h-37 relative">
          <div className="absolute inset-0 blur-lg animate-pulse opacity-50 bg-linear-to-r from-blue-500 to-purple-600 rounded-full"></div>
          <Image
            src="/Kenneth_Izokun.jpg"
            alt="Kenneth image"
            className="rounded-full object-cover"
            fill
          />
        </div>
        <h1 className="text-center my-6 text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide text-transparent bg-clip-text bg-linear-to-r from-indigo-500 to-gray-300">
          Hi, I&apos;m a Web Developer
        </h1>
        <AnimatedIntro />
        <Link
          href="#projects"
          className="flex w-fit items-center justify-center gap-2 rounded-full bg-linear-to-r from-blue-900 to-purple-800 px-6 py-3 font-medium text-gray-300 transition-all duration-300 hover:scale-105 hover:from-blue-800 hover:to-purple-700"
        >
          See my work <LuArrowRight />
        </Link>
      </div>
    </section>
  );
}
