import React, { useState } from "react";
import { Link } from "react-router-dom";

const uttar_pradesh_stories = [
  {
    slug: "jaunpur-uttar-pradesh",
    title: "Shiraz-E-Hind Jaunpur: A Journey Through Sharqi Grandeur",
    image: "/Image/01-jaunpur-uttar-pradesh.jpg",
  },
  {
    slug: "all-saints-garrison-church-lucknow-uttar-pradesh",
    title: "The Red-Brick Heritage: All Saints Garrison Church Lucknow",
    image: "/Image/01-all-saints-garrison-church-lucknow-uttar-pradesh-01.jpg",
  },
  {
    slug: "La Martiniere College Lucknow: History, Architecture, Timings & Visitor Guide",
    title: "La Martiniere College Lucknow: The School Inside a 200-Year-Old Palace",
    image: "/Image/la-martiniere-college-lucknow-uttar-pradesh-01.jpg",
  },
  {
    slug: "dilkhusha-kothi-garden-lucknow-uttar-pradesh-travel-guide",
    title: "Dilkusha Kothi Lucknow: History, Architecture & the Story Behind the Palace",
    image: "/Image/dilkhusha-kothi-garden-lucknow-uttar-pradesh-travel-guide-01.jpg",
  },
  {
    slug: "old-lucknow-heritage-walk-lucknow-uttar-pradesh-travel-guide",
    title: "Heritage Walk in Lucknow: Exploring Rumi Darwaza, Chhota Imambara & Husainabad",
    image: "/Image/01-old-lucknow-heritage-walk.jpg",
  },
  {
    slug: "sikandar-bagh-lucknow-uttar-pradesh-travel-guide",
    title: "Sikandar Bagh Lucknow: History, Battle of 1857, Virangana Uda Devi, Timings & Visitor Guide",
    image: "/Image/sikandar-bagh-lucknow-uttar-pradesh-01.jpg",
  },
  {
    slug: "residency-lucknow-uttar-pradesh-travel-guide",
    title: "The Residency Lucknow: History, Museum, Timings, Ticket Price & Travel Guide",
    image: "/Image/residency-lucknow-uttar-pradesh-travel-guide-01.jpg",
  },
  {
    slug: "Janeshwar-mishra-park-lucknow-uttar-pradesh-travel-guide",
    title: "Janeshwar Mishra Park Lucknow: Exploring the City's Largest Green Escape (Timings, Attractions, Boating & Visitor Guide)",
    image: "/Image/janeshwar-mishra-park-lucknow-uttar-pradesh-travel-guide-01.jpg",
  },
  {
    slug: "bara-imambara-lucknow-uttar-pradesh-travel-guide",
    title: "Bara Imambara, Lucknow: History, Bhool Bhulaiya, Timing, Entry Fee and Complete Travel Guide",
    image: "/Image/bara-imambara-lucknow-uttar-pradesh-travel-guide-01.jpg",
  },
];

const ITEMS_PER_PAGE = 5;

export default function UttarPradesh() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(uttar_pradesh_stories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStories = uttar_pradesh_stories.slice(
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
          Uttar Pradesh Photo Stories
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