import React, { useState, useEffect, useRef } from "react";
import { stories } from "./Webstories";
import { Link } from "react-router-dom";

const Upcoming_events = [
  {
    slug: "javed-ali-spellbound-tour-noida",
    title: "Javed Ali Spellbound Tour Noida",
    image: "/Image/javed-ali-spellbound-tour-noida.jpg",
  },
  {
    slug: "sanam-night-of-nostalgia-delhi",
    title: "Sanam Night Of Nostalgia Delhi",
    image: "/Image/sanam-night-of-nostalgia-delhi.jpg",
  },
  {
    slug: "whipmantra-concert-gurugram",
    title: "Whipmantra Concert Gurugram",
    image: "/Image/whipmantra-concert-gurugram.jpg",
  },
];

export default function LatestNews() {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  const intervalRef = useRef(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Track screen size for responsive card dimensions
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCards = isMobile ? 2 : 4;
  const itemWidth = isMobile ? 200 : 240; // Card width in px
  const gap = 16; // Matches Tailwind gap-4
  const cardWidth = itemWidth + gap;

  // Clone stories for the seamless loop
  const extendedStories = [...stories, ...stories.slice(0, visibleCards)];

  // AUTO SLIDE
  const startAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2000);
  };

  const stopAutoSlide = () => clearInterval(intervalRef.current);

  useEffect(() => {
    startAutoSlide();
    return () => stopAutoSlide();
  }, []);

  // RESET LOOP
  useEffect(() => {
    if (index >= stories.length) {
      const timer = setTimeout(() => {
        setIndex(0);
      }, 200);
      return () => clearTimeout(timer);
    }
  }, [index]);

  // NAVIGATION HANDLERS
  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => prev + 1);
  };

  // TOUCH SWIPE HANDLERS (MOBILE)
  const handleTouchStart = (e) => {
    stopAutoSlide();
    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      handleNext(); // Swiped left
    } else if (distance < -40) {
      handlePrev(); // Swiped right
    }
    startAutoSlide();
  };

  return (
    <div className="w-full py-8 lg:py-15 px-4 md:px-10 lg:ml-40 rounded-2xl overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* LEFT PANEL */}
        <div
          className="lg:col-span-3 relative overflow-hidden group/slider"
          onMouseEnter={stopAutoSlide}
          onMouseLeave={startAutoSlide}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* FADE EDGES (Desktop only) */}
          <div className="hidden lg:block absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-black/80 to-transparent z-10 pointer-events-none"></div>
          <div className="hidden lg:block absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-black/80 to-transparent z-10 pointer-events-none"></div>

          {/* LEFT PREVIOUS BUTTON */}
          <button
            onClick={handlePrev}
            className="absolute left-2 lg:left-4 top-1/2 -translate-y-1/2 bg-black/40 lg:bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 lg:p-3 rounded-full z-20 transition duration-300 opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100 shadow-md focus:outline-none"
            aria-label="Previous Slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4 lg:w-5 lg:h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>

          {/* RIGHT NEXT BUTTON */}
          <button
            onClick={handleNext}
            className="absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 bg-black/40 lg:bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white p-2 lg:p-3 rounded-full z-20 transition duration-300 opacity-100 lg:opacity-0 lg:group-hover/slider:opacity-100 shadow-md focus:outline-none"
            aria-label="Next Slide"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-4 h-4 lg:w-5 lg:h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>

          {/* WRAPPER */}
          <div className="px-1 lg:pl-10 lg:pr-0">
            {/* SLIDER */}
            <div
              className="flex gap-4 items-center transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${index * cardWidth}px)`,
              }}
            >
              {extendedStories.map((item, i) => {
                const isActive = i >= index && i < index + visibleCards;

                return (
                  <div
                    key={i}
                    className={`
                      flex-shrink-0 transition-all duration-700
                      ${isActive ? "opacity-100 scale-100" : "opacity-40 scale-95"}
                    `}
                    style={{ width: `${itemWidth}px` }}
                  >
                    <Link to={`/webstories/${item.slug}`}>
                      {/* CARD */}
                      <div className="relative w-full aspect-[9/16] rounded-[20px] overflow-hidden shadow-xl group/card cursor-pointer">
                        {/* MEDIA */}
                        {item.video ? (
                          <video
                            src={item.video}
                            autoPlay
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover group-hover/card:scale-110 transition duration-500"
                          />
                        ) : (
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover/card:scale-110 transition duration-500"
                          />
                        )}

                        {/* OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                        {/* TEXT */}
                        <div className="absolute bottom-0 p-3 lg:p-4 text-white">
                          <p className="text-xs lg:text-sm font-semibold leading-tight line-clamp-2">
                            {item.title}
                          </p>
                          <p className="text-[11px] lg:text-xs opacity-80 mt-1">
                            {item.createdBy}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL (Commented out as requested) */}
        {/* <div className="bg-white rounded-xl shadow p-4 h-[380px] flex flex-col"> ... </div> */}
      </div>
    </div>
  );
}
