import React, { useState } from "react";
import { Link } from "react-router-dom";

const nepal_stories = [
  {
    slug:"dhulikhel-nepal-travel-guide",
    title:"Dhulikhel, Nepal: Places to Visit, Things to Do & Travel Guide",
    image:"/Image/13-kailashnath-mahadev-sangi-dhulikhel-nepal.jpg"
  },
   {
    slug:"chitwan-national-park-nepal-travel-guide",
    title:"Chitwan National Park Nepal: A Complete Travel Guide",
    image:"/Image/03-greater-rhino--chitwan-national-park-nepal.jpg"
  },
  {slug:"chandragiri-hills-nepal-travel-guide",
   title:"Chandragiri Hills, Nepal: Best Places to Visit, Things to Do & Complete Travel Guide",
   image:"/Image/11-chandragiri-hills-nepal.jpg"
  },
  {
    slug: "manang-nepal-travel-guide",
    title: "Manang Nepal: Travel Guide, Places to Visit, Route & Things to Do",
    image: "/Image/01-manang-annapurna-3-gangapurna-nepal.jpg",
  },
  {
    slug: "boudhanath-stupa-kathmandu-nepal",
    title: "Boudhanath Stupa, Kathmandu: History, Timings, Entry Fee & Travel Guide",
    image: "/Image/01-boudhanath-temple-ariel-view-kathmandu-nepal-pexels-volker-meyer.jpg",
  },
  {
    slug: "annapurna-region-nepal-travel-guide",
    title: "Annapurna Region Nepal: The Complete Guide to Trekking, Adventure & Mountain Life",
    image: "/Image/01-annapurna-range-nepal.jpg",
  },
  {
    slug: "pokhara-nepal-travel-guide",
    title: "Pokhara Nepal: Best Places, Food & Complete Travel Guide",
    image: "/Image/01-phewa-lake-pokhara-nepal.jpg",
  },
  {
    slug: "mustang-nepal-travel-guide",
    title: "Mustang Nepal: Complete Travel Guide to Places, Culture & Things to Do",
    image: "/Image/01-tsarang-chorten-charang-mustang-nepal.jpg",
  },
  {
    slug: "patan-nepal-travel-guide",
    title: "Patan, Nepal: Best Places to Visit, Things to Do & Complete Travel Guide",
    image: "/Image/01-patan-lalitpur-nepal-aerial-view.jpg",
  },
  {
    slug: "pashupatinath-temple-kathmandu-nepal-travel-guide",
    title: "Pashupatinath Temple, Kathmandu: History, Timings, Entry Fee & Travel Guide",
    image: "/Image/01-pashupatinath-temple-kathmandu-nepal.jpg",
  },
  {
    slug: "kathmandu-nepal-travel-guide",
    title: "Kathmandu Nepal: Best Places, Shopping, Food, Cafes & Complete Travel Guide",
    image: "/Image/01-kathmandu-nepal.jpg",
  },
  {
    slug: "nagarkot-nepal-travel-guide",
    title: "Nagarkot, Nepal: Best Places to Visit, Things to Do & Complete Travel Guide",
    image: "/Image/01-nagarkot-himalayan-view-nepal.jpg",
  },
  {
    slug: "bhaktapur-nepal-travel-guide",
    title: "Bhaktapur, Nepal: Best Places to Visit, Things to Do & Complete Travel Guide",
    image: "/Image/01-nyatpola-bhairav-temple-bhaktapur-nepal.jpg",
  },
];

const ITEMS_PER_PAGE = 5;

export default function Nepal() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(nepal_stories.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentStories =nepal_stories.slice(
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
          Nepal Photo Stories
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
