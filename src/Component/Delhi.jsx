import React, { useState } from "react";
import { Link } from "react-router-dom";

const delhi_stories = [
  {
    slug: "pracheen-hanuman-mandir-connaught-place-delhi-travel-guide",
    title: "Pracheen Hanuman Mandir Delhi – History, Timings & the Soul of Connaught Place",
    image: "/Image/pracheen-hanuman-mandir-connaught-place-delhi-travel-guide-01.jpg",
  },
  {
    slug: "palika-bazaar-connaught-place-new-delhi-travel-guide",
    title: "Palika Bazaar Delhi – Underground Shopping, Bargaining & the Chaos of Connaught Place",
    image: "/Image/palika-bazaar-connaught-place-new-delhi-travel-guide-01.jpg",
  },
  {
    slug: "tughlaqabad-fort-delhi-travel-guide",
    title: "Tughlaqabad Fort Delhi – History, Ruins, Mystery & the Story of a Forgotten City",
    image: "/Image/tughlaqabad-fort-delhi-travel-guide-01.jpg",
  },
  {
    slug: "mehrauli-archaeological-park-delhi-travel-guide",
    title: "Mehrauli Archaeological Park Delhi: History, Monuments, Timings, Entry Fee The Park That Ate a Thousand Years of History",
    image: "/Image/mehrauli-archaeological-park-delhi-travel-guide-01.jpg",
  },
  {
    slug: "jantar-mantar-delhi-travel-guide",
    title: "Jantar Mantar Delhi - Complete Guide, History, Timings & Things to Do",
    image: "/Image/jantar-mantar-delhi-travel-guide-01.jpg",
  },
  {
    slug: "lajpat-nagar-market-delhi-travel-guide",
    title: "Lajpat Nagar Market Guide: Shopping, Food, Tips & How to Reach",
    image: "/Image/lajpat-nagar-market-delhi-01.png",
  },
  {
    slug: "sarojini-nagar-market-delhi-travel-guide",
    title: "Sarojini Nagar Market, Delhi: The Ultimate Budget Shopping Guide",
    image: "/Image/sarojini-nagar-market-delhi-01.png",
  },
  {
    slug: "safdarjung-tomb-delhi-travel-guide",
    title: "Safdarjung’s Tomb: Delhi’s Most Underrated Mughal Monument History, Timings and Travel Guide",
    image: "/Image/safdarjung-tomb-delhi-travel-guide-01.jpg",
  },
  {
    slug: "red-fort-delhi-travel-guide",
    title: "Red Fort, Delhi: History, Timings, Best Time to Visit & The Story Most People Miss",
    image: "/Image/red-fort-delhi-01.png",
  },
  {
    slug: "hazrat-nizamuddin-dargah-delhi-travel-guide",
    title: "Hazrat Nizamuddin Dargah, Delhi: History, Qawwali Timings, Entry & Complete Travel Guide",
    image: "/Image/hazrat-nizamuddin-dargah-delhi-travel-guide-01.png",
  },
  {
    slug: "lotus-temple-delhi-travel-guide",
    title: "Lotus Temple Delhi: A Silent Escape in the Heart of Chaos–Timings, Entry & Travel Guide",
    image: "/Image/lotus-temple-delhi-travel-guide-01.png",
  },
  {
    slug: "connaught-place-new-delhi-travel-guide",
    title: "Things to Do in Connaught Place Delhi: Best Places & Food Guide",
    image: "/Image/connaught-place-new-delhi-travel-guide-01.png",
  },
  {
    slug: "qutub-minar-delhi-travel-guide",
    title: "Qutub Minar Delhi: History, Height, Timings, Entry Fee, How to Reach & Nearby Places",
    image: "/Image/qutub-minar-delhi-01.png",
  },
  {
    slug: "delhi-mysterious-place-travel-guide",
    title: "Delhi’s Most Mysterious Places People Still Talk About",
    image: "/Image/mysterious-places-in-delhi-01.png",
  },
  {
    slug: "malcha-mahal-delhi-travel-guide",
    title: "Malcha Mahal Delhi: The Haunted Palace Hidden Inside a Forest (Complete Travel Guide)",
    image: "/Image/malcha-mahal-delhi-01.png",
  },
  {
    slug: "india-gate-delhi-travel-guide",
    title: "India Gate Delhi Travel Guide: History, Timings, Best Time to Visit & How to Reach",
    image: "/Image/india-gate-delhi-01.png",
  },
  {
    slug: "jama-masjid-delhi-travel-guide",
    title: "Jama Masjid Delhi Travel Guide: Timings, Entry Fee, History, How to Reach & Nearby Places",
    image: "/Image/Jama-Masjid-Delhi.jpg",
  },
];

const ITEMS_PER_PAGE = 5;

export default function Delhi() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(delhi_stories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStories = delhi_stories.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <div className="w-full px-2 ml-2 sm:px-4 md:px-10 mt-25 mb-5">
      <div
        className="
          w-full max-w-[1100px] py-6 sm:py-8 lg:py-15 px-4 md:px-10 lg:ml-40 rounded-2xl
          bg-black/50 backdrop-blur-md
          sm:bg-black/30
          lg:bg-white lg:backdrop-blur-0 lg:shadow-lg
        "
      >
        {/* HEADING */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 sm:mb-5 text-white lg:text-black">
          Delhi Photo Stories
        </h2>

        {/* LIST (5 ARTICLES PER PAGE) */}
        <div>
          {currentStories.map((item) => (
            <Link to={`/${item.slug}`} key={item.slug} className="block">
              <div
                className="
                  flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4 p-2 rounded-lg
                  hover:bg-white/10 lg:hover:bg-gray-100
                  transition
                "
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[88px] h-[64px] sm:w-[110px] sm:h-[80px] shrink-0 object-cover rounded-md"
                />

                <p className="text-xs sm:text-sm md:text-base font-medium leading-snug text-white lg:text-black line-clamp-3">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* PAGINATION CONTROLS */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-6">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg text-sm font-medium border border-white/30 text-white lg:border-gray-300 lg:text-black disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-white/10 lg:hover:bg-gray-100 transition"
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition cursor-pointer ${
                  currentPage === page
                    ? "bg-white text-black lg:bg-black lg:text-white"
                    : "border border-white/30 text-white lg:border-gray-300 lg:text-black hover:bg-white/10 lg:hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg text-sm font-medium border border-white/30 text-white lg:border-gray-300 lg:text-black disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-white/10 lg:hover:bg-gray-100 transition"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
