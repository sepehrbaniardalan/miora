import React from 'react'
import SearchBar from '@/components/ui/searchInput';
import { SlidersHorizontal } from "lucide-react";
import MainSwiper from '@/components/mainSwiper';
import MainFooter from '@/components/mainFooter';
export default function page() {
  return (
    <>
      {/* header */}
      <div className='pt-8 flex justify-between'>
        <div className='bg-gray-100 w-11.5 ml-4 rounded-full h-11.5 flex items-center  justify-center'>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.9453 24.4593V24.946C12.9453 26.6327 14.3133 28.0007 16.0013 28.0007V28.0007C17.6893 28.0007 19.0573 26.6327 19.0573 24.9447V24.458" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#8C8C8C" />
            <path d="M18.4427 7.668V6.444C18.4427 5.09467 17.3494 4 15.9987 4V4C14.648 4 13.5547 5.09467 13.5547 6.444V7.668" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#8C8C8C" />
            <path d="M8.75327 13.5833V13.5833C8.75327 10.246 11.4586 7.54199 14.7946 7.54199H17.2119C20.5493 7.54199 23.2533 10.2473 23.2533 13.5833V13.5833V17.3127C23.2533 18.0193 23.5346 18.698 24.0346 19.198L24.8893 20.0527C25.3893 20.5527 25.6706 21.2313 25.6706 21.938V21.938C25.6706 23.33 24.5426 24.458 23.1506 24.458H8.85594C7.46394 24.458 6.33594 23.33 6.33594 21.938V21.938C6.33594 21.2313 6.61727 20.5527 7.11727 20.0527L7.97194 19.198C8.47194 18.698 8.75327 18.0193 8.75327 17.3127V13.5833Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="#8C8C8C" />
          </svg>
        </div>
        <div className='flex mr-5 gap-4'>
          <div >
            <p className='font-sans  font-bold'>سلام خوش آمدید</p>
            <p className='text-right mt-1 text-gray-500'>مونای عزیز</p>
          </div>
          <img src="/pics/profile.jpg" alt="" className='w-14 h-14 object-cover rounded-full' />
        </div>
      </div>
      {/* body */}
      <div className='flex gap-2 justify-center mt-8'>
        <button className='bg-black p-3 h-12 rounded-xl'><SlidersHorizontal color="#ffffff" /></button>
        <SearchBar className={"w-[80%]"} />
      </div>
      <div className='mt-7'>
        <MainSwiper />
      </div>
{/* part */}
      <div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
















      <div className='flex justify-center mt-10 mb-10'>
        <MainFooter />
      </div>
    </>
  )
}
