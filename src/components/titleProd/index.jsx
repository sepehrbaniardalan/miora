'use client';
import React from 'react'
import { useRouter } from 'next/navigation'
export default function TitleProd({leftT}) {
  const router = useRouter();
  return (
        <div className='flex justify-between mx-8'>
        <p className='font-vazir text-gray-600 font-medium text-sm mt-2 cursor-pointer' onClick={() => router.push('/products')}>مشاهده همه</p>
        <h2 className='font-vazir font-bold text-lg'>{leftT}</h2>
      </div>
  )
}
