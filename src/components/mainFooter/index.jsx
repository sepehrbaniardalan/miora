
import React from 'react'
import { User, Search, ChartBarBig, Jacket, House } from "lucide-react";
import Link from 'next/link';
export default function MainFooter() {
  return (
    <div className="flex items-center justify-around w-[95%] bg-[#000000B2] rounded-full py-3 mb-2">
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <User size={22} strokeWidth={2} color="white" />
        <p className="text-gray-200 text-xs">پروفایل</p>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
      <Link href="/search">
        <Search size={22} strokeWidth={2} color="white" />
        <p className="text-gray-200 text-xs">جستجو</p>
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
      <Link href='/categories'>
        <ChartBarBig size={22} strokeWidth={2} color="white" />
        <p className="text-gray-200 text-xs">دسته بندی</p>
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <Link href="/products">
          <Jacket size={22} strokeWidth={2} color="white" />
          <p className="text-gray-200 text-xs">محصولات</p>
        </Link>
      </div>
      <div className="flex flex-col items-center justify-center gap-1 w-1/5">
        <Link rel="stylesheet" href="/" >
        <House size={22} strokeWidth={2} color="white" />
        <p className="text-gray-200 text-xs">خانه</p>
      </Link>
    </div>

    </div >
  )
}
