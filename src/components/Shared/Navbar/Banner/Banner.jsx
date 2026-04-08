import React from "react";
import { Link } from "react-router";

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 min-h-[80vh] rounded-4xl my-8 container mx-auto">
        <div className="hero-content flex-col lg:flex-row-reverse w-full justify-center">
          <img
            src="/src/assets/pngwing 1.png"
            className="max-w-sm rounded-lg shadow-2xl mb-10"
          />
          <div>
            <h1 className="text-5xl font-bold">
              Books to Freshen Up <br /> your Bookshelf!
            </h1>

            <Link
              to="/books"
              className="View The list btn btn-primary w-50 mt-10 rounded-full"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
