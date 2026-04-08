import React, { useContext, useEffect, useState } from "react";
import { BookContext } from "../BookContext";
import BookCard from "../../components/Shared/Navbar/Homepage/UI/BookCard";

const ListedWishList = ({ sortingType }) => {
  const { wishList } = useContext(BookContext);
  console.log(wishList);

  const [filteredWishList, setFilteredWishList] = useState(wishList);

  useEffect(() => {
    if (sortingType) {
      if (sortingType === "Pages") {
        const sortedData = [...wishList].sort((a, b) => a.totalPages - b.pages);
        setFilteredWishList(sortedData);
      } else if (sortingType === "Rating") {
        const sortedData = [...wishList].sort((a, b) => b.rating - a.rating);
        setFilteredWishList(sortedData);
      }
    }
  }, [sortingType, wishList]);

  if (filteredWishList.length === 0) {
    return (
      <div className="mt-20">
        <div className="flex flex-col items-center justify-center min-h-112.5 p-10 bg-[#0f1115] rounded-2xl border border-slate-800 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-900/20 blur-[100px] rounded-full"></div>

          <div className="relative flex flex-col items-center mb-10">
            <div className="text-amber-500/80 animate-bounce [animation-duration:5s] filter drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="72"
                height="72"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.59.79-1.35.79-2.17 0-1.03-.3-2.45-1.05-3.21a1.2 1.2 0 0 0-1.7 0c-.75.75-2.18 1.05-3.21 1.05-.82 0-1.58.08-2.17.79z" />
                <path d="m12 15 2 2 4-4-1-1" />
                <path d="M17 11V7l-5-5-5 5v4c0 3 2 6 5 6s5-3 5-6Z" />
                <path d="M9 21h6" />
              </svg>
            </div>

            <div className="absolute -bottom-4 flex space-x-4">
              <div className="w-1 h-1 bg-amber-200 rounded-full animate-ping [animation-duration:3s]"></div>
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse [animation-delay:1s]"></div>
              <div className="w-1 h-1 bg-amber-200 rounded-full animate-ping [animation-duration:2s] [animation-delay:0.5s]"></div>
            </div>
          </div>

          <div className="text-center z-10">
            <h3 className="text-2xl font-medium text-amber-50/90 tracking-widest uppercase mb-3 italic">
              A Void in the Archives
            </h3>
            <p className="text-slate-400 max-w-xs mx-auto mb-10 font-light leading-relaxed">
              Your wishlist is currently a blank scroll. Cast a spell and fill
              it with wonders.
            </p>

            <a
              href="/"
              className="inline-block px-10 py-3 border border-amber-900/50 text-amber-500/80 hover:text-amber-200 hover:border-amber-500 hover:bg-amber-500/5 transition-all duration-700 tracking-[0.2em] text-sm uppercase"
            >
              Begin the Journey
            </a>
          </div>

          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-slate-800"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-slate-800"></div>
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {filteredWishList.map((book, ind) => (
          <BookCard key={ind} book={book}></BookCard>
        ))}
      </div>
    </div>
  );
};

export default ListedWishList;
