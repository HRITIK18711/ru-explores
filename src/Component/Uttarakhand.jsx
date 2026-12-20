import React, { useState } from "react";
import { Link } from "react-router-dom";

const uttarakhand_stories = [
  {
    slug: "kedarkantha-trek-uttarakhand-travel-guide",
    title: "Kedarkantha Trek Uttarakhand – Best Time, Itinerary & Complete Snow Trek Guide",
    image: "/Image/Kedarkantha-trek-uttarakhand-travel-guide-01.jpg",
  },
  {
    slug: "chopta-tungnath-chandrashila-trek-uttarakhand-travel-guide",
    title: "Chopta Tungnath Chandrashila Trek Uttarakhand – Best Time, Itinerary & Travel Guide",
    image: "/Image/chopta-tungnath-chandrashila-trek-uttarakhand-01.jpg",
  },
];

const ITEMS_PER_PAGE = 5;

export default function Uttarakhand() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(uttarakhand_stories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStories =uttarakhand_stories.slice(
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
          Uttarakhand Photo Stories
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
