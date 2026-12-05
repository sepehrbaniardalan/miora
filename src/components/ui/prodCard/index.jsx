
import { useState } from "react";

export default function ProductCard({
  title = "لباس ورزشی نایکی",
  image = "pics/prodCardPhoto.png",
  price = 99500000,
  oldPrice = 99500000,
  discount = 15,
}) {
  const [liked, setLiked] = useState(false);
  return (
    <div
      dir="rtl"
      className="w-[310px] rounded-[28px] border border-gray-200 bg-white p-2.5 font-sans shadow-sm">
      <div className="relative aspect-[4/4.6] overflow-hidden rounded-[22px] bg-gray-200">
        <img
          src={image}
          className="h-full w-full object-cover"/>
          <div className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-white">
            {discount}%
          </div>
        <button
          type="button"
          onClick={() => setLiked((v) => !v)}
          aria-pressed={liked}   
          className={`absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 transition-colors hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-black ${  liked ? "text-red-500" : "text-black"}`}>
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill={liked ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
        </button>
      </div>
      <div className="px-3 pb-3 pt-5">
        <h3 className="text-right text-xl font-bold text-gray-900">
          {title}
        </h3>
        <div className="mt-8 flex items-end justify-between">
            <div className="text-base text-gray-400 line-through">
              {oldPrice.toLocaleString("fa-IR")}
            </div>:<div />
          <div className="flex items-end gap-1.5" dir="rtl">
            <div className="text-2xl font-bold leading-none text-gray-900">
              {price.toLocaleString("fa-IR")}
            </div>
            <div className="text-sm leading-none text-gray-500">
              تومان
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
