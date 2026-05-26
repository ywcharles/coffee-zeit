import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-primary text-center"
    >
      <div className="flex flex-col items-center justify-center gap-4 ">
        <h2 className="font-header  tracking-widest text-3xl md:text-6xl lg:text-8xl font-bold ">
          Coffee Zeit
        </h2>
      </div>
      <Link
        href="/#menu"
        className="z-20 mt-6 px-6 py-3 bg-primary text-white text-sm uppercase tracking-wider w-fit"
      >
        View Menu
      </Link>
    </section>
  );
};

export default Hero;
