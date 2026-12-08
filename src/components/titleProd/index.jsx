import React from 'react'

export default function TitleProd({leftT}) {
  return (
        <div className='flex justify-between mx-8'>
        <p className='font-vazir text-gray-600 font-medium text-sm mt-2'>مشاهده همه</p>
        <h2 className='font-vazir font-bold text-lg'>{leftT}</h2>
      </div>
  )
}
