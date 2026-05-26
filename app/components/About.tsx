import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-24"
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 lg:gap-16 w-full max-w-5xl">
        {/* Image */}
        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-square shrink-0">
          <Image
            src="/exterior.jpg"
            alt="Photo of Coffee Zeit"
            fill
            className="object-cover rounded-sm"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-4  w-full max-w-xs sm:max-w-sm md:max-w-md">
          <h3 className="text-3xl uppercase font-header font-semibold text-primary">
            About
          </h3>
          <p className="tracking-wide leading-7 text-sm md:text-base text-black/70">
            At Coffee Zeit, coffee is more than a daily routine, it’s a moment
            to slow down. Inspired by European café culture and rooted in the
            energy of Philadelphia’s Old City, Coffee Zeit blends thoughtfully
            crafted drinks, warm hospitality, and minimalist design into a space
            that feels both modern and familiar. From expertly pulled espresso
            shots to signature matcha creations and fresh pastries, every detail
            is made with intention. Whether you’re stopping in for your morning
            ritual, catching up with friends, or settling in for a few hours of
            work, Coffee Zeit was created to be a place where good coffee and
            good moments meet.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
