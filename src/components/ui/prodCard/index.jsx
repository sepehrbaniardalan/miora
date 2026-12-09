'use client'
import { useState } from 'react';
import { Heart } from 'lucide-react';
export default function ProductCard({ image, title, price }) {
  const [liked, setLiked] = useState(false);
  return (
    <div dir='rtl' className='w-[190px] shrink-0 p-2 rounded-3xl border border-gray-100 bg-white'>
      <div className='relative rounded-2xl overflow-hidden bg-gray-200'>
        <img src={image} alt={title} className='w-full h-[200px] object-cover' />
        <button
          onClick={() => setLiked(!liked)}
          className='absolute top-2 right-2 p-2 rounded-full bg-white/80'>
          <Heart
            size={22}
            strokeWidth={1.5}
            className={liked ? 'text-red-500' : 'text-black'}
            fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className='font-vazir text-lg mt-4 px-1 font-medium'>{title}</p>
      <div className='flex items-center gap-1 mt-2 mb- px-1 justify-end'>
        <span className='font-vazir text-l font-bold'>
          {Number(price).toLocaleString('fa-IR')}
        </span>
        <span className='font-vazir text-xs text-gray-400'>تومان</span>
      </div>
    </div>
  );
}