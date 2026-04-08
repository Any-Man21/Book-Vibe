import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../BookContext";
import BookCard from "../../components/Shared/Navbar/Homepage/UI/BookCard";

const ListedReadList = ({ sortingType }) => {
  const { storedBooks, wishList } = useContext(BookContext);
  console.log(storedBooks, wishList);
  const [filteredBooks, setFilteredBooks] = useState(storedBooks);
  console.log(filteredBooks);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "Pages") {
        const sortedData = [...storedBooks].sort(
          (a, b) => a.totalPages - b.pages,
        );
        setFilteredBooks(sortedData);
      } else if (sortingType === "Rating") {
        const sortedData = [...storedBooks].sort((a, b) => b.rating - a.rating);
        setFilteredBooks(sortedData);
      }
    }
  }, [sortingType, storedBooks]);

  if (filteredBooks.length === 0)
    return (
      <div className="mt-20">
        <div class="relative flex flex-col items-center justify-center min-h-112.5 p-10 bg-[#0d1b2a] rounded-3xl border-4 border-double border-slate-800 overflow-hidden group">
          <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,#1d4ed8_0%,transparent_60%)] opacity-10 animate-pulse [animation-duration:8s]"></div>

          <div class="relative mb-12 flex flex-col items-center">
            <div class="absolute -top-4 w-12 h-12 bg-sky-500 rounded-full blur-xl opacity-40 animate-pulse [animation-duration:2s]"></div>

            <div class="relative z-10 text-sky-200 animate-[bounce_6s_ease-in-out_infinite]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="72"
                height="72"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="filter drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </div>
          </div>

          <div class="relative w-full max-w-sm h-12 mb-6">
            <div class="absolute left-1/4 -translate-x-1/2 bottom-0 flex flex-col items-center animate-[floatSatyr_4s_ease-in-out_infinite]">
              <div class="flex -space-x-1 mb-1 opacity-70">
                <div class="w-3 h-3 bg-orange-950 border border-orange-800 rounded-full -rotate-45 skew-x-12"></div>
                <div class="w-3 h-3 bg-orange-950 border border-orange-800 rounded-full rotate-45 skew-x-12"></div>
              </div>
              <div class="w-6 h-6 bg-orange-900/60 rounded-full border border-orange-800 animate-pulse [animation-duration:3s]"></div>
            </div>

            <div class="absolute right-1/4 translate-x-1/2 bottom-0 flex flex-col items-center animate-[floatHero_5s_ease-in-out_infinite] [animation-delay:1s]">
              <div class="w-2 h-6 bg-red-700 rounded-t-full -skew-y-12 border border-red-900 -mb-1"></div>
              <div class="w-6 h-6 bg-slate-500 rounded-full border border-slate-400"></div>
            </div>
          </div>

          <div class="text-center z-10">
            <h3 class="text-2xl font-bold text-sky-100 tracking-tight mb-2 font-serif uppercase animate-pulse [animation-duration:5s]">
              The Scroll of Prophecies is Blank
            </h3>
            <p class="text-slate-400 max-w-sm mx-auto mb-10 text-base font-light italic">
              Even the wisest heroes must read. Your reading list is empty. Add
              your next adventure and start your quest!
            </p>

            <a
              href="/"
              class="inline-flex items-center justify-center px-10 py-4 text-[#78350f] bg-[#f59e0b] hover:bg-[#fbbf24] font-bold rounded-xl transition-all duration-300 transform group-hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] active:scale-95 text-lg mb-5"
            >
              Add To Your Quest
              <svg
                xmlns="http://www.w3.org/2000/svg"
                class="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform animate-pulse [animation-duration:1s]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2.5"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
          </div>

          <div class="absolute top-0 left-0 w-full h-full border border-slate-700/50 rounded-3xl pointer-events-none"></div>
        </div>
      </div>
    );
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {filteredBooks.map((book, ind) => (
          <BookCard key={ind} book={book}></BookCard>
        ))}
      </div>
    </div>
  );
};

export default ListedReadList;
