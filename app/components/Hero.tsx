import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-primary uppercase text-center"
    >
      <div className="flex flex-col items-center justify-center gap-4 ">
        <h2 className="font-header  tracking-widest text-3xl md:text-6xl lg:text-8xl font-bold ">
          Arterial Coffee
        </h2>
        <p className="md:text-2xl font-subheader">
          where quality coffee meets a space you won’t want to leave.
        </p>
      </div>
    </section>
  );
};

export default Hero;
