import React from "react";

const hours = [
  { day: "Monday", time: "CLOSED" },
  { day: "Tuesday", time: "8:00 AM – 4:00 PM" },
  { day: "Wednesday", time: "8:00 AM – 4:00 PM" },
  { day: "Thursday", time: "8:00 AM – 4:00 PM" },
  { day: "Friday", time: "8:00 AM – 4:00 PM" },
  { day: "Saturday", time: "8:00 AM – 4:00 PM" },
  { day: "Sunday", time: "9:00 AM – 4:00 PM" },
];

// Get today's day name to highlight current day
const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-24 gap-12"
    >
      <h3 className="text-3xl uppercase font-semibold text-primary font-header">
        Visit Us
      </h3>

      <div className="flex flex-col lg:flex-row items-start justify-center gap-10 lg:gap-16 w-full max-w-5xl">
        
        {/* Left: Hours + Address */}
        <div className="flex flex-col gap-8 w-full max-w-xs sm:max-w-sm shrink-0">
          
          {/* Hours */}
          <div className="flex flex-col gap-3 font-header">
            <h4 className="text-sm uppercase text-black/50 tracking-widest">
              Hours
            </h4>
            <ul className="space-y-2">
              {hours.map(({ day, time }) => {
                const isToday = day === today;
                return (
                  <li
                    key={day}
                    className={`flex justify-between gap-6 text-sm ${
                      isToday
                        ? "text-primary font-semibold"
                        : "text-black/60"
                    }`}
                  >
                    <span className="uppercase">{day}</span>
                    <span>{time}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Address & Contact */}
          <div className="flex flex-col gap-3 font-header">
            <h4 className="text-sm uppercase text-black/50 tracking-widest">
              Location
            </h4>
            <address className="not-italic text-sm text-black/60 space-y-1 leading-6">
              <p>246 Race St.</p>
              <p>Philadelphia, PA 19106</p>
            </address>
            <a
              href="https://www.google.com/maps/place/Coffee+Zeit/@39.9538685,-75.1471027,17z/data=!3m1!4b1!4m6!3m5!1s0x89c6c92e26c0aab7:0x96fbd4a42197c381!8m2!3d39.9538685!4d-75.1445278!16s%2Fg%2F11vjhs09k4?entry=ttu&g_ep=EgoyMDI2MDUyMC4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary underline underline-offset-4 hover:opacity-70 transition"
            >
              Get Directions ↗
            </a>
          </div>
        </div>

        {/* Right: Embedded Google Map */}
        <div className="w-full hidden md:flex flex-1 min-h-64 sm:min-h-80 lg:min-h-96 rounded-sm overflow-hidden border border-black/10">
          <iframe
            title="Coffee Zeit Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3058.4420472708853!2d-75.14710272401186!3d39.953868471517765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c6c92e26c0aab7%3A0x96fbd4a42197c381!2sCoffee%20Zeit!5e0!3m2!1sen!2sus!4v1779804359195!5m2!1sen!2sus"
            width="100%"
            height="100%"
            style={{ border: 0, minHeight: "360px" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

export default Contact;