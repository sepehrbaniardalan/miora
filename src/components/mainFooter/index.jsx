
import React from 'react'
import { User, Search, ChartBarBig, Jacket, House } from "lucide-react";

export default function MainFooter() {
  return (
    <div className="flex items-center justify-around w-[95%] bg-[#000000B2] rounded-full py-3 mb-4">
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <User size={22} strokeWidth={2} color="gray" />
        <p className="text-gray-400 text-xs">پروفایل</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <Search size={22} strokeWidth={2} color="gray" />
        <p className="text-gray-400 text-xs">جستجو</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <ChartBarBig size={22} strokeWidth={2} color="gray" />
        <p className="text-gray-400 text-xs">دسته بندی</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <Jacket size={22} strokeWidth={2} color="gray" />
        <p className="text-gray-400 text-xs">محصولات</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <House size={22} strokeWidth={2} color="white" />
        <p className="text-white text-xs">خانه</p>
      </div>

    </div>
  )
}
