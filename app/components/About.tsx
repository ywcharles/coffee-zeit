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
        <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-square flex-shrink-0">
          <Image
            src="/interior2.jpg"
            alt="Photo of Arterial Coffee"
            fill
            className="object-cover rounded-sm"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-4 font-header w-full max-w-xs sm:max-w-sm md:max-w-md">
          <h3 className="text-3xl uppercase font-semibold text-primary">
            About
          </h3>
          <p className="tracking-wide leading-7 text-sm md:text-base text-black/70">
            Sharaine and Sharla Brown's introduction to coffee came in St.
            Elizabeth, Jamaica, where the sisters would help their grandmother
            pick coffee cherries. Fast forward to 2021, when the Browns opened
            Arterial Coffee, a cozy establishment in the city's
            Mantua/Powelton Village neighborhood that specializes in locally
            sourced coffees, teas and small bites. The spacious and bright cafe
            is an ideal study spot for nearby college students and the salmon
            avocado toast is a game-changer. It's the kind of place you could
            spend an entire day with a book (or your laptop).
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;