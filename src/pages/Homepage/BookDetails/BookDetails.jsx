import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../../Context/BookContext";

const BookDetails = () => {
  const { id } = useParams();

  const books = useLoaderData();
  const expectedBook = books.find((book) => book.bookId == id);

  const { handleMarkAsRead, handleWishList } = useContext(BookContext);

  return (
    <div className="min-h-screen py-8 px-4 md:py-12">
      <div className="max-w-5xl mx-auto">
        <div className="card lg:card-side bg-base-100 shadow-xl">
          <figure className="lg:w-1/3 bg-base-200">
            <img
              src={expectedBook.image}
              alt={expectedBook.bookName}
              className="w-full h-64 lg:h-full object-contain p-4"
            />
          </figure>
          <div className="card-body lg:w-2/3 p-6 lg:p-10">
            <div className="space-y-2">
              <h2 className="card-title text-2xl md:text-3xl lg:text-4xl font-bold">
                {expectedBook.bookName}
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                by {expectedBook.author}
              </p>
            </div>

            <p className="text-pink-600 font-semibold text-sm md:text-base">
              {expectedBook.category}
            </p>

            <p className="text-gray-700 text-sm md:text-base leading-relaxed">
              {expectedBook.review}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {expectedBook.tags.map((tag, index) => (
                <div
                  key={index}
                  className="badge badge-secondary text-green-800 font-semibold px-3 py-2 text-xs md:text-sm"
                >
                  {tag}
                </div>
              ))}
            </div>

            <div className="card-actions border-t pt-4 mt-2">
              <div className="w-full space-y-2 text-sm md:text-base">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Number of pages:</span>
                  <span className="font-semibold">
                    {expectedBook.totalPages}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Publisher:</span>
                  <span className="font-semibold">
                    {expectedBook.publisher}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Year of publishing:</span>
                  <span className="font-semibold">
                    {expectedBook.yearOfPublishing}
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full mt-4">
                <button
                  className="btn btn-soft bg-blue-800 text-white hover:bg-blue-900 px-6 py-3 rounded-full flex-1 font-semibold"
                  onClick={() => handleMarkAsRead(expectedBook)}
                >
                  Mark As Read
                </button>
                <button
                  className="btn border-2 border-blue-950 bg-transparent text-blue-950 hover:bg-blue-950 hover:text-white px-6 py-3 rounded-2xl flex-1 font-semibold"
                  onClick={() => handleWishList(expectedBook)}
                >
                  Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
