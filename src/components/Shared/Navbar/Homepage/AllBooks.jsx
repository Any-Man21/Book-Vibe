import React, { use } from "react";
import BookCard from "./UI/BookCard";

const booksPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(booksPromise);
  console.log(books);
  return (
    <div className="container mx-auto">
      <div className="font-bold text-5xl text-center mt-20 mb-10 ">
        <span
          className="font-serif text-6xl font-light tracking-[0.2em] uppercase
             text-transparent bg-clip-text bg-linear-to-br from-blue-50 via-indigo-100 to-slate-500
             drop-shadow-[0_0_12px_rgba(224,242,254,0.8)]
             hover:drop-shadow-[0_0_20px_rgba(224,242,254,1)] 
             transition-all duration-700 ease-in-out"
        >
          Books
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {books.map((book, index) => {
          return <BookCard key={index} book={book} />;
        })}
      </div>
    </div>
  );
};

export default AllBooks;
