import React from "react";
import { CiStar } from "react-icons/ci";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  return (
    <div>
      <Link
        to={`/bookDetails/${book.bookId}`}
        className="card bg-gray-800 shadow-sm"
      >
        <figure className="p-10">
          <img
            src={book.image}
            alt={book.bookName}
            className="rounded-xl h-68 "
          />
        </figure>
        <div className="card-body">
          <div className="flex items-center gap-2 ">
            {book.tags.map((tag, index) => {
              return (
                <div
                  key={index}
                  className="badge badge-secondary text-green-800 font-semibold"
                >
                  {tag}
                </div>
              );
            })}
          </div>
          <h2 className="card-title">
            <h2 className="font-bold text-2xl line-clamp-1">{book.bookName}</h2>
          </h2>
          <p className="font-semibold text-lg">{book.author}</p>
          <div className="card-actions justify-between border-t border-dashed pt-8 border-pink-300">
            <div className="font-semibold">{book.category}</div>
            <div className="font-semibold flex gap-2 items-center">
              {book.rating} <CiStar className="text-2xl" />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;
