import Image from "next/image";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center text-primary text-center gap-4 px-6 md:px-20 "
    >
      <div className="flex flex-col items-start justify-center w-full">
        <h2 className="font-header tracking-widest text-4xl md:text-7xl lg:text-9xl font-bold ">
          Coffee Zeit
        </h2>
      </div>
      <div className="relative w-full h-[50vh] min-h-50 bg-gray-300 rounded-2xl">

        <Image fill alt="Coffee Zeit" src="/interior.jpg" className="object-cover rounded-2xl"/>
      </div>
    </section>
  );
};

export default Hero;
