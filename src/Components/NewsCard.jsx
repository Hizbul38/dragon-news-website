import React from 'react';
import { AiFillStar } from 'react-icons/ai';
import { CiBookmark } from 'react-icons/ci';
import { FaRegEye, FaShareAlt } from 'react-icons/fa';

const NewsCard = ({ news }) => {
  const { title, author, thumbnail_url, details, rating, total_view } = news;

  // Format date nicely
  const formattedDate = new Date(author.published_date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <div className="card bg-base-200 shadow-md rounded-2xl border border-gray-200 overflow-hidden mx-5">
      {/* Author Info */}
      <div className="flex items-center justify-between px-4 pt-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="text-sm font-semibold">{author.name}</h2>
            <p className="text-xs text-gray-500">{formattedDate}</p>
          </div>
        </div>
        <button className="text-gray-500 hover:text-primary flex items-center">
            <CiBookmark size={20}/>
          <FaShareAlt size={20} />
        </button>
      </div>

      {/* Title */}
      <div className="px-4 mt-3">
        <h3 className="font-semibold text-base md:text-lg leading-tight">
          {title}
        </h3>
      </div>

      {/* Image */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-xl w-full h-80 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 mt-3">
        <p className="text-sm text-gray-600">
          {details.length > 200 ? (
            <>
              {details.slice(0, 200)}...{" "}
              <span className="text-primary font-semibold cursor-pointer">
                Read More
              </span>
            </>
          ) : (
            details
          )}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t mt-4 text-sm">
        <div className="flex items-center text-warning">
          {Array.from({ length: rating.number }, (_, i) => (
            <AiFillStar key={i} />
          ))}
          <span className="ml-1 text-gray-700 font-medium">
            {rating.number.toFixed(1)}
          </span>
        </div>
        <div className="flex items-center text-gray-500 gap-1">
          <FaRegEye/>
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;