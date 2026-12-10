'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Heart } from 'lucide-react'

export default function ProductCard({ id, image, title, price }) {
  const router = useRouter()
  const [liked, setLiked] = useState(false)
  return (
    <div
      dir="rtl"
      onClick={() => id && router.push(`/products/${id}`)}
      className="w-[190px] shrink-0 cursor-pointer rounded-3xl border border-gray-100 bg-white p-2"
    >
      <div className="relative overflow-hidden rounded-2xl bg-gray-200">
        <img src={image} alt={title} className="h-[200px] w-full object-cover" />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            setLiked(!liked)
          }}
          aria-label="افزودن به علاقه‌مندی‌ها"
          className="absolute right-2 top-2 rounded-full bg-white/80 p-2"
        >
          <Heart
            size={22}
            strokeWidth={1.5}
            className={liked ? 'text-red-500' : 'text-black'}
            fill={liked ? 'currentColor' : 'none'}
          />
        </button>
      </div>
      <p className="mt-4 px-1 font-vazir text-lg font-medium">{title}</p>
      <div className="mt-2 flex items-center justify-end gap-1 px-1">
        <span className="font-vazir text-base font-bold">
          {Number(price).toLocaleString('fa-IR')}
        </span>
        <span className="font-vazir text-xs text-gray-400">تومان</span>
      </div>
    </div>
  )
}